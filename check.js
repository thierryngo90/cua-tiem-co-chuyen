const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const read = file => readFileSync(join(__dirname, file), "utf8");
const html = read("index.html");
const rules = html.match(/<script id="game-rules">([\s\S]*?)<\/script>/);
assert.ok(rules, "Không tìm thấy luật chơi trong index.html");
const context = vm.createContext({});
vm.runInContext(read("story.js"), context, { filename: "story.js" });
vm.runInContext(rules[1], context, { filename: "index.html:game-rules" });
const { Story, Game } = context;

function checkText(value, where) {
  assert.ok(typeof value === "string" && value.trim(), `Thiếu nội dung ở ${where}`);
}

let claims = 0;
let lies = 0;
const moveIds = new Set();
const people = Object.keys(Story.people);
assert.equal(people.length, 3);
assert.equal(Game.questionLimit, 4);
for (const [id, fact] of Object.entries(Story.facts)) {
  assert.ok(Object.hasOwn(fact.versions, fact.truth), `Thiếu phiên bản đúng của sự thật ${id}`);
}

for (const dayNumber of [1, 2]) {
  const day = Story.days[dayNumber];
  checkText(day.title, `tiêu đề ngày ${dayNumber}`);
  checkText(day.scene, `bối cảnh ngày ${dayNumber}`);
  assert.ok(day.questions.length > Game.questionLimit, `Ngày ${dayNumber} phải có câu hỏi để bỏ lại`);
  assert.ok(day.decisions.length >= 3 && day.decisions.length <= 4, `Số quyết định ngày ${dayNumber} phải từ 3 đến 4`);

  for (const person of people) {
    const count = day.questions.filter(question => question.person === person).length;
    assert.ok(count >= 2 && count <= 3, `${person} phải có từ 2 đến 3 câu hỏi ngày ${dayNumber}`);
  }
  for (const move of [...day.questions, ...day.decisions]) {
    checkText(move.id, `mã lựa chọn ngày ${dayNumber}`);
    checkText(move.label, move.id);
    assert.ok(!moveIds.has(move.id), `Mã lựa chọn bị trùng: ${move.id}`);
    moveIds.add(move.id);
  }
  for (const choice of day.decisions) checkText(choice.bulletin, `bản tin của ${choice.id}`);
  for (const question of day.questions) {
    assert.ok(people.includes(question.person), `Khách không hợp lệ ở ${question.id}`);
    const { fact: key, value, lie } = question.claim;
    const fact = Story.facts[key];
    assert.ok(fact && Object.hasOwn(fact.versions, value), `Phiên bản lời khai chưa định nghĩa: ${question.id}`);
    const contradicts = value !== fact.truth;
    assert.equal(lie === true, contradicts, `Lời khai trái sự thật chưa đánh dấu hoặc gắn cờ nhầm: ${question.id}`);
    checkText(Game.reply(question), `lời đáp của ${question.id}`);
    claims++;
    if (contradicts) lies++;
  }
}

const endings = new Set();
const decisionPairs = new Set();
const mornings = new Map();
let routes = 0;

// Duyệt theo đúng thứ tự chọn câu hỏi, kể cả khi hai đường dẫn tới cùng một trạng thái.
function walk(game, depth) {
  const moves = Game.moves(game);
  if (game.ending) {
    assert.equal(depth, 10, "Một ván phải đi qua 8 lượt hỏi và 2 quyết định");
    assert.equal(moves.length, 0, "Đã tới kết thúc mà vẫn còn lựa chọn");
    assert.equal(game.decisions.length, 2);

    const ending = Story.endings[game.ending];
    assert.ok(ending, `Thiếu kết thúc ${game.ending}`);
    if (!endings.has(game.ending)) {
      checkText(ending.title, `tiêu đề kết thúc ${game.ending}`);
      checkText(ending.line, `nội dung kết thúc ${game.ending}`);
      endings.add(game.ending);
    }
    const pair = game.decisions.join(" / ");
    if (!decisionPairs.has(pair)) {
      for (const line of Game.bulletin(game)) checkText(line, `bản tin của ${pair}`);
      decisionPairs.add(pair);
    }
    routes++;
    return;
  }

  assert.ok(depth < 10, "Chưa kết thúc sau 2 ngày");
  assert.equal(game.day, depth < 5 ? 1 : 2);
  assert.equal(game.asked.length, depth % 5);
  assert.equal(new Set(game.asked).size, game.asked.length, "Một câu hỏi bị dùng hai lần trong ngày");
  assert.ok(moves.length, `Ngõ cụt ở ngày ${game.day}, sau ${game.asked.length} câu hỏi`);
  const day = Story.days[game.day];
  const expected = Game.isAsking(game) ? day.questions.length - game.asked.length : day.decisions.length;
  assert.equal(moves.length, expected, "Thiếu lựa chọn trong một nhánh");

  if (depth === 5 && !mornings.has(game.decisions[0])) {
    const morning = Game.morning(game.state);
    assert.ok(morning.length, `Thiếu hậu quả của ${game.decisions[0]}`);
    for (const line of morning) checkText(line, `sáng hôm sau của ${game.decisions[0]}`);
    mornings.set(game.decisions[0], morning.join(" "));
  }
  for (const move of moves) walk(Game.choose(game, move.id), depth + 1);
}

walk(Game.start(), 0);

let expectedRoutes = 1;
for (const day of Object.values(Story.days)) {
  expectedRoutes *= day.decisions.length;
  for (let turn = 0; turn < Game.questionLimit; turn++) expectedRoutes *= day.questions.length - turn;
}
assert.equal(routes, expectedRoutes, "Chưa duyệt đủ tổ hợp lựa chọn");
assert.equal(decisionPairs.size, Story.days[1].decisions.length * Story.days[2].decisions.length);
assert.equal(new Set(mornings.values()).size, Story.days[1].decisions.length, "Hậu quả ngày 2 trùng nhau");
assert.ok(endings.size >= 4, "Phải đạt được ít nhất 4 kết thúc");
assert.equal(endings.size, Object.keys(Story.endings).length, "Có kết thúc không thể tới");

console.log(`Đạt. ${routes.toLocaleString("vi-VN")} nhánh tới đích, ${decisionPairs.size} cặp quyết định, 0 ngõ cụt.`);
console.log(`${claims} lời khai hợp lệ, gồm ${lies} lời nói dối đã khai báo.`);
console.log(`${endings.size} kết thúc đạt được.`);
