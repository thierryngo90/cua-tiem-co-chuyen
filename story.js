// Sửa nội dung trong dấu ngoặc kép. Giữ nguyên tên các mục và mã như tu, hau, lien.
globalThis.Story = {
  opening: "Bạn vừa tiếp quản tiệm tạp hóa kiêm bán cà phê trong một con hẻm Sài Gòn. Hồi còn trông tiệm, dì Bảy hay bảo cứ ghi sổ cho người quen, tới cuối tuần tính. Tuần này tới lượt bạn cầm sổ.",
  people: {
    tu: { name: "Cô Tư", description: "Bán xôi đầu hẻm, nói gọn và hay lo cho người khác." },
    hau: { name: "Hậu", description: "Sửa xe bên kia hẻm, ngại mang tiếng nhờ vả." },
    lien: { name: "Liên", description: "Em họ Hậu, dễ bắt chuyện, hay ghé cà phê trước giờ vô xưởng." },
  },

  // truth chọn việc thật sự xảy ra. versions chứa cách từng người kể cùng việc đó.
  // Câu trả lời chọn phiên bản khác truth phải có lie: true ngay trong lời khai.
  facts: {
    cash: {
      truth: "tu",
      versions: {
        notme: {
          tu: "Sáu chục hả? Hồi nãy tui lo gom thúng xôi, đâu có để ý ai đụng hũ tiền. Bạn đếm lại coi, chắc dì Bảy ghi lộn đó.",
        },
        tu: {
          tu: "Tui lấy sáu chục đưa chú giao đá. Ổng cần tiền thối, mà khách chờ đá quá trời. Tui tính bù vô trước lúc đếm tiền. Quay ra quay vô, quên thiệt.",
          hau: "Tui thấy cô Tư lấy sáu chục đưa chú giao đá. Tui tính kêu cô ghi vô sổ, đúng lúc có người dắt xe qua kêu vá vỏ. Tới hồi quay lại, chú đó đi rồi.",
        },
      },
    },
    counter: {
      truth: "pump",
      versions: { pump: { lien: "Tui thấy anh Hậu đứng sau quầy. Lúc đó tui lo kiếm cái ghế, quay lại thì ảnh đang cuộn dây điện của cái bơm xe. Còn hũ tiền thì tui đâu thấy ảnh đụng." } },
    },
    breakfast: {
      truth: "owed",
      versions: { owed: { hau: "Tui còn thiếu cô Tư ba bữa xôi. Cô dặn có tiền thì trả, đừng kể ai, tại bả cũng từng thiếu tiền vá xe của tui. Với cô Tư thì tui chịu ơn, chớ chuyện hũ tiền tui kể sao thấy vậy." } },
    },
    rumor: {
      truth: "spread",
      versions: {
        spread: { lien: "Chiều qua tui lỡ nói với chú giao đá là tui nghi anh Hậu. Ảnh là anh họ tui. Tui tính qua hỏi ảnh trước, vậy mà gặp chú đó lại buột miệng." },
        kept: { lien: "Tui mới hỏi anh Hậu thôi. Có kể ai nữa đâu. Chuyện chưa rõ, nói ra rồi gặp nhau ngoài hẻm cũng kỳ." },
      },
    },
    debt: {
      truth: "weekly",
      versions: { weekly: { tu: "Hậu mua chai nước, Liên lấy ly cà phê. Dì Bảy hay gạch vô sổ, cuối tuần tụi nó ghé trả một lượt. Liên uống xong còn hay xếp ghế phụ tui rồi mới vô xưởng." } },
    },
    envelope: {
      truth: "repaid",
      versions: {
        repaid: {
          tu: "Có ba tờ hai chục. Tui ghi ‘Tư gửi lại’ ngoài bì, đặt bên hũ tiền hồi bạn đang kéo bạt. Tui chạy về liền, nồi xôi còn để trên bếp.",
          hau: "Tui thấy cô Tư đặt phong bì cạnh hũ tiền. Cô kêu tui tránh ra cho cô ghi mấy chữ lên bì. Tui chỉ kịp thấy tên cô trước khi ra dắt xe vô lề.",
        },
      },
    },
    tin: {
      truth: "lienMoved",
      versions: { lienMoved: { lien: "Tui cất vô lon bánh quy dưới quầy. Mưa tạt, cái góc đó ướt nhẹp. Bạn đang kéo bạt nên tui tính lát nữa nói, rồi lo lấy cà phê quên luôn." } },
    },
    apology: {
      truth: "wanted",
      versions: { wanted: { hau: "Chú giao đá nghe chuyện rồi, sáng còn chọc tui coi chừng hụt thêm. Tui muốn chú biết ai cầm tiền. Còn vô tiệm mua chai nước mà phải kể lại đầu đuôi hoài thì tui ngán lắm." } },
    },
    privacy: {
      truth: "wanted",
      versions: { wanted: { tu: "Tui tính đưa tiền rồi nói cho rõ với bạn. Tới trưa tui còn phải ngồi bán xôi đối diện chú giao đá. Nếu cần nói với chú, cho tui nói trước một tiếng nha." } },
    },
  },

  days: {
    1: {
      title: "Hũ tiền lẻ hụt sáu chục",
      scene: "Xế chiều, bạn đối lại tờ giấy dì Bảy để dưới hũ tiền. Tiền lẻ hụt sáu chục. Cô Tư đang gom thúng xôi, Hậu đứng ngoài cửa chờ lấy nước, còn Liên đã kéo ghế ngồi. Nãy giờ cả ba đều có ghé qua quầy. Bạn còn ít phút hỏi chuyện trước khi họ về.",
      questions: [
        { id: "tu-cash", person: "tu", label: "Cô biết sáu chục đó đi đâu không?", claim: { fact: "cash", value: "notme", lie: true } },
        { id: "tu-debt", person: "tu", label: "Hồi trước dì Bảy ghi sổ cho ai vậy cô?", claim: { fact: "debt", value: "weekly" } },
        { id: "hau-cash", person: "hau", label: "Hồi nãy anh thấy gì ở quầy?", claim: { fact: "cash", value: "tu" } },
        { id: "hau-breakfast", person: "hau", label: "Sao cứ nhắc cô Tư là anh ngập ngừng?", claim: { fact: "breakfast", value: "owed" } },
        { id: "lien-counter", person: "lien", label: "Em thấy gì lúc Hậu đứng sau quầy?", claim: { fact: "counter", value: "pump" } },
        { id: "lien-rumor", person: "lien", label: "Em kể chuyện tiền lẻ với ai chưa?", claim: { fact: "rumor", value: "kept", lie: true } },
      ],
      decisions: [
        {
          id: "talk-tu",
          label: "Mời cô Tư nói riêng và hẹn sáng mai làm rõ",
          bulletin: "Hôm qua bạn giữ chuyện trong tiệm và hẹn cô Tư sáng nay nói tiếp.",
          effects: { trust: { tu: 1, hau: 1 }, relations: { tuHau: 1 } },
        },
        {
          id: "blame-hau",
          label: "Quy Hậu lấy tiền trước mặt cả ba, ngưng bán chịu cho anh",
          bulletin: "Hôm qua bạn quy Hậu lấy tiền và gạch tên anh khỏi trang bán chịu.",
          effects: { trust: { tu: -1, hau: -2, lien: 1 }, relations: { tuHau: -1, tuLien: -1, hauLien: -2 }, credit: { hau: false } },
        },
        {
          id: "post-note",
          label: "Dán giấy báo hụt tiền ở quầy, để nguyên sổ bán chịu",
          bulletin: "Tờ giấy báo hụt tiền vẫn nằm dưới miếng băng keo trên quầy.",
          effects: { trust: { tu: -1 }, relations: { tuLien: -1, hauLien: -1 } },
        },
      ],
    },
    2: {
      title: "Phong bì biến mất",
      scene: "Mưa tạt vô quầy đúng lúc cô Tư ghé. Cô đặt một phong bì cạnh hũ tiền rồi chạy về canh nồi xôi. Lúc bạn kéo bạt xong, chỗ đó chỉ còn một vệt nước. Hậu ghé lấy chai nước, Liên đang đứng chờ cà phê. Cô Tư quay lại để hỏi bạn đã thấy phong bì chưa.",
      questions: [
        { id: "tu-envelope", person: "tu", label: "Cô để gì trong phong bì?", claim: { fact: "envelope", value: "repaid" } },
        { id: "tu-privacy", person: "tu", label: "Cô muốn chuyện này nói tới đâu?", claim: { fact: "privacy", value: "wanted" } },
        { id: "hau-envelope", person: "hau", label: "Anh có thấy cô Tư đặt phong bì không?", claim: { fact: "envelope", value: "repaid" } },
        { id: "hau-apology", person: "hau", label: "Giờ anh muốn tiệm xử lý sao?", claim: { fact: "apology", value: "wanted" } },
        { id: "lien-tin", person: "lien", label: "Em có dời phong bì lúc mưa tạt không?", claim: { fact: "tin", value: "lienMoved" } },
        { id: "lien-rumor-again", person: "lien", label: "Sao chú giao đá cũng biết chuyện hôm qua?", claim: { fact: "rumor", value: "spread" } },
      ],
      decisions: [
        {
          id: "settle-openly",
          label: "Rủ cả ba tìm phong bì và nói rõ chuyện trước mặt mọi người",
          bulletin: "Liên mở lon bánh quy, lấy ra phong bì có ba tờ hai chục. Trước mặt cả ba, bạn nói rõ cô Tư mượn tiền để đưa chú giao đá. Bạn dặn Hậu cứ ghi sổ như hồi dì Bảy trông tiệm.",
        },
        {
          id: "settle-privately",
          label: "Hỏi riêng Liên về phong bì, rồi chỉnh lại sổ bán chịu",
          bulletin: "Liên chỉ bạn cái lon bánh quy. Bạn đếm đủ tiền, báo riêng với cô Tư rồi chỉnh lại sổ để Hậu vẫn được ghi nợ cuối tuần.",
        },
        {
          id: "close-ledger",
          label: "Dừng tìm phong bì và ngưng bán chịu cho cả tiệm",
          bulletin: "Bạn thôi tìm phong bì và gấp sổ bán chịu lại. Chuyện sáu chục vẫn chưa ai nói cho ra lẽ trước quầy.",
        },
      ],
    },
  },

  morning: {
    trust: {
      tu: {
        positive: "Cô Tư kê ghế sát quầy, chờ bạn hỏi.",
        negative: "Cô Tư đứng ngay ngạch cửa, tay vẫn giữ quai thúng.",
      },
      hau: {
        positive: "Hậu kéo ghế vô gần để nghe cho rõ.",
        negative: "Hậu đặt chai nước xuống, nói chuyện mà mắt cứ nhìn ra xe.",
      },
      lien: { positive: "Liên ghé sát quầy, có vẻ sẵn lòng kể tiếp chuyện hôm qua." },
    },
    relations: {
      tuHau: { positive: "Thấy Hậu đi ngang, cô Tư để sẵn một gói xôi trên ghế cho anh." },
      tuLien: { negative: "Liên nhích ghế nhường cô Tư, cô khẽ lắc đầu." },
      hauLien: {
        negative: "Hậu nghe Liên gọi thì chỉ gật đầu.",
        strained: "Liên vừa gọi ‘anh Hai’ thì Hậu dắt xe ra xa thêm một chút.",
      },
    },
    credit: {
      active: "Ba người vẫn có tên trong sổ bán chịu.",
      suspended: "Hậu móc tiền túi trả chai nước. Tên anh đã bị gạch khỏi sổ bán chịu.",
    },
  },

  endings: {
    "same-table": { title: "Ba cái ghế kê chung", line: "Cô Tư ngồi lại, tự kể cho chú giao đá khi chú ghé. Liên quay sang xin lỗi Hậu. Lúc bạn rót thêm nước đá, ba cái ghế đã kê chung một bàn." },
    "hau-returns": { title: "Hậu ghé lại", line: "Hậu nhận lời đính chính. Tới chiều anh ghé mua chai nước, nhờ ghi sổ rồi đi thẳng. Liên đứng ngay đó, có câu xin lỗi mà chưa kịp nói." },
    "tu-leaves": { title: "Cái ghế cô Tư để trống", line: "Hậu với Liên ngồi lại. Cô Tư nghe xong thì xách thúng đi. Chiều đó cô ghé mua đường, trả tiền ngay ở cửa rồi mang về." },
    "quiet-repair": { title: "Chuyện dừng ở quầy", line: "Cô Tư gói cho bạn một phần xôi gửi chú giao đá. Cô bảo để cô tự kể với chú sau. Hậu với Liên vẫn ghé, ngồi hai đầu bàn uống cà phê." },
    "rumor-lingers": { title: "Tin đồn còn ngoài hẻm", line: "Hậu biết tiền đã về hũ. Nhưng khi chú giao đá lại nhắc chuyện cũ, Hậu đặt chai nước còn nguyên xuống quầy, nhờ tính tiền rồi đi." },
    "closed-ledger": { title: "Cuốn sổ gấp lại", line: "Liên đếm tiền xem đủ trả cà phê rồi mới gọi. Hậu chạy xe ngang, cô Tư mang bình qua quán khác lấy nước nóng. Trên quầy còn ba cái ly úp từ sáng." },
  },
};
