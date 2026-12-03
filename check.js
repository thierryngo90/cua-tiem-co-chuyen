const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const read = file => readFileSync(join(__dirname, file), "utf8");
const rules = read("index.html").match(/<script id="game-rules">([\s\S]*?)<\/script>/);
assert.ok(rules, "Thiếu luật chơi trong index.html");
const context = vm.createContext({});
vm.runInContext(read("story.js"), context, { filename: "story.js" });
vm.runInContext(rules[1], context, { filename: "index.html:game-rules" });
const { Story, Game } = context;

const people = ["tu", "hau", "lien"];
const choices = ["A", "B", "C", "D"];
const expectedLies = ["1.tu", "2.lienAtOneHeart"];
const declaredLies = [];
let claimCount = 0;

assert.deepEqual(Object.keys(Story.people), people);
assert.equal(Game.days, 2);
assert.equal(Game.maxHearts, 3);
assert.deepEqual({ ...Story.facts }, { cash: "tu", counter: "pump", rumor: "lien" });

for (const [number, day] of Object.entries(Story.days)) {
  assert.deepEqual(Object.keys(day.claims), people);
  assert.deepEqual(Array.from(day.decisions, choice => choice.id), choices);
  const replies = { ...day.claims };
  if (day.lienAtOneHeart) replies.lienAtOneHeart = day.lienAtOneHeart;
  for (const [person, claim] of Object.entries(replies)) {
    const label = `${number}.${person}`;
    assert.ok(claim.line?.trim(), `Thiếu lời khai ${label}`);
    assert.ok(Object.hasOwn(Story.facts, claim.fact) && claim.value, `Thiếu sự kiện ở ${label}`);
    assert.equal(claim.lie === true, claim.value !== Story.facts[claim.fact], `Cờ nói dối sai ở ${label}`);
    if (claim.lie) declaredLies.push(label);
    claimCount++;
  }
}
assert.deepEqual(declaredLies, expectedLies);

// Kiểm tra các mức tim, kể cả mức chưa thể có trước khi hỏi trong một ván.
for (const person of people) {
  for (let hearts = 0; hearts <= Game.maxHearts; hearts++) {
    const game = Game.start();
    const dayOne = { ...game, hearts: { ...game.hearts, [person]: hearts } };
    assert.equal(Game.ask(dayOne, person).replies[person], Story.days[1].claims[person]);

    const dayTwo = { ...dayOne, day: 2 };
    const reply = Game.ask(dayTwo, person).replies[person];
    if (hearts === 0) {
      assert.deepEqual({ ...reply }, { line: `💔 ${Story.people[person].name} còn giận bạn nên không muốn nói.` });
    } else if (person === "lien" && hearts === 1) {
      assert.equal(reply, Story.days[2].lienAtOneHeart);
    } else {
      assert.equal(reply, Story.days[2].claims[person]);
    }
  }
}

const afterDayOne = {
  A: { tu: 2, hau: 2, lien: 1 },
  B: { tu: 0, hau: 2, lien: 2 },
  C: { tu: 1, hau: 0, lien: 1 },
  D: { tu: 1, hau: 1, lien: 1 },
};
// Các cột lần lượt là lựa chọn A, B, C và D của ngày 2.
const finalTotals = { A: [6, 4, 4, 5], B: [5, 3, 4, 4], C: [3, 1, 1, 2], D: [4, 2, 2, 3] };
const endingIds = ["bustling", "steady", "quiet", "empty"];
assert.deepEqual(Array.from(Story.endings, ending => ending.id), endingIds);
assert.deepEqual(Array.from(Story.endings, ending => ending.minHearts), [6, 4, 2, 0]);
const counts = Object.fromEntries(endingIds.map(id => [id, 0]));

function askEveryone(game) {
  for (const person of people) {
    const before = game;
    game = Game.ask(game, person);
    assert.equal(game.hearts, before.hearts, "Hỏi chuyện làm đổi tim");
    assert.ok(game.replies[person]?.line, `Thiếu lời đáp của ${person} ngày ${game.day}`);
    assert.equal(Game.ask(game, person), game, `${person} trả lời hai lần trong ngày ${game.day}`);
  }
  assert.deepEqual(Object.keys(game.replies), people);
  return game;
}

function checkDecision(before, after, id) {
  const day = Story.days[before.day];
  const decision = day.decisions.find(choice => choice.id === id);
  assert.equal(after.day, before.day, "Chưa xem Sự thật mà đã chuyển ngày");
  assert.equal(after.ending, null, "Chưa xem Sự thật mà đã kết thúc");
  assert.equal(after.result?.decision, decision, `Thiếu thẻ Sự thật ngày ${before.day}, lựa chọn ${id}`);
  assert.ok(day.truth.trim() && decision.feedback.trim(), "Thiếu nội dung thẻ Sự thật");
  const expectedChanges = {};
  for (const person of people) {
    const unclamped = before.hearts[person] + (decision.hearts[person] ?? 0);
    const expected = Math.max(0, Math.min(3, unclamped));
    assert.equal(after.hearts[person], expected, `Sai tim của ${person} ngày ${before.day}, lựa chọn ${id}`);
    if (expected !== before.hearts[person]) expectedChanges[person] = expected - before.hearts[person];
  }
  assert.deepEqual({ ...after.result.changes }, expectedChanges, "Thẻ Sự thật hiện sai số tim thay đổi");
  assert.equal(Game.choose(after, id), after, "Có thể chọn thêm khi đang xem Sự thật");
}

let routes = 0;
for (const first of choices) {
  const dayOne = Game.start();
  assert.deepEqual({ ...dayOne.hearts }, { tu: 1, hau: 1, lien: 1 });
  const firstResult = Game.choose(dayOne, first);
  checkDecision(dayOne, firstResult, first);
  assert.deepEqual({ ...firstResult.hearts }, afterDayOne[first]);
  assert.deepEqual({ ...Game.choose(askEveryone(dayOne), first).hearts }, afterDayOne[first]);

  const dayTwo = Game.advance(firstResult);
  assert.equal(dayTwo.day, 2);
  assert.equal(dayTwo.hearts, firstResult.hearts);
  assert.equal(Object.keys(dayTwo.replies).length, 0, "Lời đáp ngày 1 còn hiện ở ngày 2");
  const asked = askEveryone(dayTwo);

  for (const [index, second] of choices.entries()) {
    const secondResult = Game.choose(asked, second);
    checkDecision(asked, secondResult, second);
    assert.deepEqual({ ...Game.choose(dayTwo, second).hearts }, { ...secondResult.hearts });
    const total = Object.values(secondResult.hearts).reduce((sum, count) => sum + count, 0);
    assert.equal(total, finalTotals[first][index], `Sai tổng tim ở tổ hợp ${first}/${second}`);

    const finished = Game.advance(secondResult);
    assert.ok(finished.ending, `Ngõ cụt ở tổ hợp ${first}/${second}`);
    const expected = total >= 6 ? 0 : total >= 4 ? 1 : total >= 2 ? 2 : 3;
    assert.equal(finished.ending.id, endingIds[expected]);
    assert.deepEqual(Array.from(finished.decisions), [first, second]);
    assert.equal(Game.advance(finished), finished);
    counts[finished.ending.id]++;
    routes++;
  }
}

assert.equal(routes, 16);
assert.deepEqual(counts, { bustling: 1, steady: 7, quiet: 6, empty: 2 });
console.log(`Đạt. ${routes}/16 tổ hợp tới đích, 0 ngõ cụt, mở được cả 4 kết thúc.`);
console.log(`${claimCount} lời khai hợp lệ, gồm ${declaredLies.length} lời nói dối đã khai báo.`);
for (const ending of Story.endings) console.log(`${ending.title} — ${counts[ending.id]} tổ hợp`);
