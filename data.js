const radicals = [
  {
    radical: "艹",
    name: "艹 (cǎo)",
    meaningRu: "Трава, растения. Ключ, связанный с растительным миром, травами, цветами и продуктами растительного происхождения.",
    meaningEn: "Grass, plants. A radical related to the plant kingdom, herbs, flowers, and plant-based products.",
    chars: ["菜 (cài) — овощи | vegetables", "茶 (chá) — чай | tea", "苹 (píng) — яблоко | apple", "花 (huā) — цветок | flower", "药 (yào) — лекарство | medicine", "草 (cǎo) — трава | grass"]
  },
  {
    radical: "口",
    name: "口 (kǒu)",
    meaningRu: "Рот. Обозначает действия, совершаемые ртом: говорить, есть, пить, петь и т.д.",
    meaningEn: "Mouth. Actions performed with it: speaking, eating, drinking, singing.",
    chars: ["吃 (chī) — есть | to eat", "喝 (hē) — пить | to drink", "叫 (jiào) — звать | to call", "听 (tīng) — слушать | to listen", "问 (wèn) — спрашивать | to ask", "唱 (chàng) — петь | to sing"]
  },
  {
    radical: "讠",
    name: "讠 (yán)",
    meaningRu: "Речь, слова. Упрощенная форма 言. Связан с речью, языком, общением и выражением мыслей.",
    meaningEn: "Speech, words. Simplified form of 言. Associated with communication and expressing thoughts.",
    chars: ["说 (shuō) — говорить | to speak", "话 (huà) — речь | speech", "课 (kè) — урок | lesson", "谢 (xiè) — благодарить | to thank", "读 (dú) — читать | to read", "请 (qǐng) — просить | to ask", "认识 (rènshi) — узнавать,знать | to recognize, to know", "试 (shì) — пытаться | to try", "让 (ràng) — позволять | to allow", "记 (jì) — помнить | to remember", "词 (cí) — слово | word"]
  },
  {
    radical: "饣",
    name: "饣 (shí)",
    meaningRu: "Еда, пища. Упрощенная форма 食. Указывает на еду, голод или сытость.",
    meaningEn: "Food, eat. Simplified form of 食. Indicates food, eating, hunger, or satiety.",
    chars: ["饭 (fàn) — еда | meal", "饿 (è) — голодный | hungry", "饱 (bǎo) — сытый | full", "饺 (jiǎo) — пельмень | dumpling"]
  },
  {
    radical: "犭",
    name: "犭 (quǎn)",
    meaningRu: "Собака, звери. Упрощенная форма 犬. Обозначает диких и домашних животных.",
    meaningEn: "Dog, animals. Simplified form of 犬. Denotes wild and domestic animals.",
    chars: ["狗 (gǒu) — собака | dog", "猫 (māo) — кот | cat", "狼 (láng) — волк | wolf", "狐狸 (húli) — лиса | fox", "狮 (shī) — лев | lion", "猴 (hóu) — обезьяна | monkey"]
  },
  {
    radical: "女",
    name: "女 (nǚ)",
    meaningRu: "Женщина. Обозначает женщин, родственниц и семейные отношения.",
    meaningEn: "Woman. Represents women, female relatives, and family relationships.",
    chars: ["妈 (mā) — мама | mother", "姐 (jiě) — старшая сестра | older sister", "妹 (mèi) — младшая сестра | younger sister", "她 (tā) — она | she", "奶 (nǎi) — бабушка | grandmother", "妻 (qī) — жена | wife"]
  },
  {
    radical: "心",
    name: "心 (xīn)",
    meaningRu: "Сердце. Связан с чувствами, эмоциями, мышлением и состоянием души. Может находиться внизу иероглифа (как в 想).",
    meaningEn: "Heart. Related to feelings, emotions, thinking, and state of mind. Can be at the bottom (as in 想).",
    chars: ["想 (xiǎng) — думать | to think", "您 (nín) — вы | you", "意思 (yìsī) — значение | meaning", "忘 (wàng) — забывать | to forget"]
  },
  {
    radical: "木",
    name: "木 (mù)",
    meaningRu: "Дерево. Обозначает деревья, древесину и предметы из дерева (мебель, посуду).",
    meaningEn: "Wood. Denotes trees, wood, and objects made of wood.",
    chars: ["杯 (bēi) — стакан | cup", "桌 (zhuō) — стол | table", "椅 (yǐ) — стул | chair", "楼 (lóu) — здание | building", "床 (chuáng) — кровать | bed"]
  },
  {
    radical: "氵",
    name: "氵 (shuǐ)",
    meaningRu: "Вода. Упрощенная форма 水. Связан с водой, жидкостями и процессами в воде.",
    meaningEn: "Water. Simplified form of 水. Associated with water, liquids, and processes in water.",
    chars: ["洗 (xǐ) — мыть | to wash", "游泳 (yóuyǒng) — плавать | to swim"]
  },
  {
    radical: "钅",
    name: "钅 (jīn)",
    meaningRu: "Металл. Упрощенная форма 金. Указывает на металлы, инструменты и деньги.",
    meaningEn: "Metal. Simplified form of 金. Indicates metals, tools, and money.",
    chars: ["钟 (zhōng) — часы | clock", "钱 (qián) — деньги | money", "铁 (tiě) — железо | iron"]
  },
  {
    radical: "足",
    name: "足 (zú)",
    meaningRu: "Нога, стопа. Действия, связанные с движением, ходьбой или использованием ног.",
    meaningEn: "Foot, leg. Actions related to movement, walking, or using feet.",
    chars: ["路 (lù) — дорога | road", "跑 (pǎo) — бежать | to run", "踢 (tī) — пинать | to kick", "跳 (tiào) — прыгать | to jump"]
  }
];

// 28 уникальных иероглифов для упражнений
const exercises = [
  { remainder: "句", full: "狗", meaningRu: "собака", meaningEn: "dog", answer: "犭", options: ["氵","犭", "口", "女" ], position: "left" },
  { remainder: "苗", full: "猫", meaningRu: "кот", meaningEn: "cat", answer: "犭", options: ["艹", "木","犭",  "讠"], position: "left" },
  { remainder: "乞", full: "吃", meaningRu: "есть", meaningEn: "to eat", answer: "口", options: [ "心", "女","口", "日"], position: "left" },
  { remainder: "曷", full: "喝", meaningRu: "пить", meaningEn: "to drink", answer: "口", options: ["氵","口", "扌", "讠"], position: "left" },
  { remainder: "丩", full: "叫", meaningRu: "звать", meaningEn: "to call", answer: "口", options: ["口", "犭", "女", "木"], position: "left" },
  { remainder: "射", full: "谢", meaningRu: "благодарить", meaningEn: "to thank", answer: "讠", options: [ "木", "口", "女","讠"], position: "left" },
  { remainder: "青", full: "请", meaningRu: "просить", meaningEn: "to ask", answer: "讠", options: [ "氵", "讠","犭", "心"], position: "left" },
  { remainder: "隹", full: "谁", meaningRu: "кто", meaningEn: "who", answer: "讠", options: ["讠", "口", "木", "扌"], position: "left" },
  { remainder: "司", full: "词", meaningRu: "слово", meaningEn: "word", answer: "讠", options: ["钅","讠", "女", "日"], position: "left" },
  { remainder: "上", full: "让", meaningRu: "позволять", meaningEn: "to allow", answer: "讠", options: ["讠", "心", "口", "氵"], position: "left" },
  { remainder: "马", full: "妈", meaningRu: "мама", meaningEn: "mother", answer: "女", options: [ "木", "口", "氵","女"], position: "left" },
  { remainder: "且", full: "姐", meaningRu: "старшая сестра", meaningEn: "older sister", answer: "女", options: [ "口","女", "心", "犭"], position: "left" },
  { remainder: "未", full: "妹", meaningRu: "младшая сестра", meaningEn: "younger sister", answer: "女", options: ["木", "讠", "氵","女",], position: "left" },
  { remainder: "子", full: "好", meaningRu: "хороший", meaningEn: "good", answer: "女", options: ["女", "子", "木", "口"], position: "left" },
  { remainder: "乃", full: "奶", meaningRu: "бабушка", meaningEn: " grandma", answer: "女", options: [ "氵", "心","女", "钅"], position: "left" },
  { remainder: "娄", full: "楼", meaningRu: "здание", meaningEn: "building", answer: "木", options: ["木", "女", "口", "讠"], position: "left" },
  { remainder: "先", full: "洗", meaningRu: "мыть", meaningEn: "to wash", answer: "氵", options: ["氵", "扌", "木", "心"], position: "left" },
  { remainder: "戋", full: "钱", meaningRu: "деньги", meaningEn: "money", answer: "钅", options: [ "氵", "钅","讠", "女"], position: "left" },
  { remainder: "昔", full: "错", meaningRu: "ошибка", meaningEn: "mistake", answer: "钅", options: [ "木", "口", "犭","钅",], position: "left" },
  { remainder: "相", full: "想", meaningRu: "думать", meaningEn: "to think", answer: "心", options: ["口", "木", "女", "心"], position: "bottom" },
  { remainder: "你", full: "您", meaningRu: "вы (вежл.)", meaningEn: "you (polite)", answer: "心", options: ["心", "女", "口", "讠"], position: "bottom" },
  { remainder: "亡", full: "忘", meaningRu: "забывать", meaningEn: "to forget", answer: "心", options: [ "氵", "心","木", "钅"], position: "bottom" },
  { remainder: "约", full: "药", meaningRu: "лекарство", meaningEn: "medicine", answer: "艹", options: ["艹", "木", "口", "氵"], position: "top" },
  { remainder: "化", full: "花", meaningRu: "цветок", meaningEn: "flower", answer: "艹", options: ["女", "讠", "钅","艹"], position: "top" },
  { remainder: "采", full: "菜", meaningRu: "овощи", meaningEn: "vegetables", answer: "艹", options: ["心", "艹", "口", "木"], position: "top" },
  { remainder: "各", full: "路", meaningRu: "дорога", meaningEn: "road", answer: "足", options: [ "口", "氵","足", "木"], position: "left" },
  { remainder: "包", full: "跑", meaningRu: "бежать", meaningEn: "to run", answer: "足", options: [ "扌", "女", "讠","足",], position: "left" }
];

// ==========================================
// EXERCISES 2: Remove radical from the character
// ==========================================
const exercisesPart2 = [
  // --- LEFT RADICAL ---
  { firstChar: "", remainder: "昌歌", full: "唱", meaningRu: "петь", meaningEn: "to sing", answer: "口", options: ["氵", "扌", "口", "讠"], position: "left" },
  { firstChar: "", remainder: "那里", full: "哪", meaningRu: "где", meaningEn: "where", answer: "口", options: ["口", "心", "女", "日"], position: "left" },
  { firstChar: "说", remainder: "舌", full: "话", meaningRu: "говорить", meaningEn: "to speak", answer: "讠", options: [ "氵", "口", "女","讠", ], position: "left" },
  { firstChar: "下", remainder: "果", full: "下课", meaningRu: "закончить занятие", meaningEn: "to finish class", answer: "讠", options: ["讠", "氵", "犭", "心"], position: "left" },
  { firstChar: "", remainder: "卖书", full: "读", meaningRu: "читать", meaningEn: "to read", answer: "讠", options: [ "钅", "氵","讠", "犭"], position: "left" },
  { firstChar: "告", remainder: "斥", full: "告诉", meaningRu: "сообщать", meaningEn: "to tell", answer: "讠", options: [ "犭", "讠", "木", "扌"], position: "left" },
  { firstChar: "考", remainder: "式", full: "考试", meaningRu: "сдавать экзамен", meaningEn: "to take an exam", answer: "讠", options: [ "氵", "犭", "心","讠", ], position: "left" },
  { firstChar: "", remainder: "己得", full: "记", meaningRu: "помнить", meaningEn: "to remember", answer: "讠", options: ["钅", "女","讠",  "氵"], position: "left" },
  { firstChar: "", remainder: "交子", full: "饺", meaningRu: "пельмени", meaningEn: "dumpling", answer: "饣", options: ["饣", "犭", "木", "扌"], position: "left" },
  { firstChar: "", remainder: "生名", full: "姓", meaningRu: "имя и фамилия", meaningEn: "surname", answer: "女", options: [ "氵", "犭", "心","女", ], position: "left" },
  { firstChar: "开", remainder: "台", full: "开始", meaningRu: "начинать", meaningEn: "to start", answer: "女", options: ["口", "木","女",  "氵"], position: "left" },
  { firstChar: "", remainder: "不子", full: "杯", meaningRu: "стакан", meaningEn: "cup", answer: "木", options: ["木", "氵", "犭", "心"], position: "left" },
  { firstChar: "", remainder: "奇子", full: "椅", meaningRu: "стул", meaningEn: "chair", answer: "木", options: ["木", "口", "女", "扌"], position: "left" },
  { firstChar: "学", remainder: "交", full: "学校", meaningRu: "школа", meaningEn: "school", answer: "木", options: ["氵", "木","犭", "心"], position: "left" },
  { firstChar: "飞", remainder: "几", full: "飞机", meaningRu: "самолет", meaningEn: "airplane", answer: "木", options: [ "钅", "女", "木","日"], position: "left" },
  { firstChar: "这", remainder: "羊", full: "这样", meaningRu: "такой / так", meaningEn: "appearance", answer: "木", options: [ "口","钅", "扌","木"], position: "left" },
  { firstChar: "", remainder: "殳有", full: "没", meaningRu: "не иметь", meaningEn: "to not have", answer: "氵", options: ["氵", "钅","犭", "心"], position: "left" },
  { firstChar: "", remainder: "票亮", full: "漂", meaningRu: "красивый", meaningEn: "beautiful", answer: "氵", options: [  "女", "氵","日"], position: "left" },
  { firstChar: "", remainder: "酉店", full: "酒", meaningRu: "отель", meaningEn: "hotel", answer: "氵", options: [ "钅", "木","氵", "扌"], position: "left" },
  { firstChar: "", remainder: "斿泳", full: "游", meaningRu: "плавать", meaningEn: "to swim", answer: "氵", options: ["钅", "氵", "犭", "心"], position: "left" },
  { firstChar: "分", remainder: "中", full: "分钟", meaningRu: "минута", meaningEn: "minute", answer: "钅", options: ["钅","足", "女", "日"], position: "left" },
  { firstChar: "走", remainder: "各", full: "走路", meaningRu: "идти пешком", meaningEn: "to walk", answer: "足", options: [ "口","足", "木", "扌"], position: "left" },
  { firstChar: "", remainder: "包步", full: "跑", meaningRu: "бегать", meaningEn: "to run", answer: "足", options: ["氵", "犭", "心","足"], position: "left" },
  { firstChar: "", remainder: "兆舞", full: "跳", meaningRu: "танцевать", meaningEn: "to jump / dance", answer: "足", options: [ "口", "木","足", "扌"], position: "left" },

  // --- TOP RADICAL ---
  { firstChar: "", remainder: "平果", full: "苹", meaningRu: "яблоко", meaningEn: "apple", answer: "艹", options: ["艹", "木", "口", "犭"], position: "top" },

  // --- BOTTOM RADICAL ---
  { firstChar: "", remainder: "乍么", full: "怎", meaningRu: "как", meaningEn: "how", answer: "心", options: ["心", "木", "女", "日"], position: "bottom" },
  { firstChar: "", remainder: "音思", full: "意", meaningRu: "значение", meaningEn: "meaning", answer: "心", options: ["钅", "女", "心", "日"], position: "bottom" },
  { firstChar: "", remainder: "卓子", full: "桌", meaningRu: "стол", meaningEn: "table", answer: "木", options: ["犭", "木", "女", "心"], position: "bottom" }
];