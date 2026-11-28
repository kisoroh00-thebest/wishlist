// Здесь хранится твой виш-лист. Чтобы добавить желание, скопируй блок { ... } и поменяй значения.
// emoji: картинка-смайлик для карточки
// title: название подарка
// price: примерная цена в евро (просто число, без кавычек); null — цены нет, на карточке будет «…»
// link: ссылка на товар (необязательно; если пусто "" — кнопки на карточке не будет)
// priority: 1 = было бы неплохо, 2 = очень хочу, 3 = мечта
// note: короткая пометка (вкус, цвет, размер, модель...)

const WISHES = [
  {
    emoji: "🪥",
    title: "Зубная паста Marvis Whitening Mint",
    price: 10,
    link: "",
    priority: 2,
    note: "Белый тюбик, отбеливающая, 85 мл"
  },
  {
    emoji: "🎧",
    title: "Apple AirPods Max",
    price: 580,
    link: "",
    priority: 2,
    note: "Чёрные (цвет Midnight), версия с USB-C"
  },
  {
    emoji: "💻",
    title: "MacBook",
    price: 1200,
    link: "",
    priority: 2,
    note: ""
  },
  {
    emoji: "🛌",
    title: "Пижама оверсайз (baggy)",
    price: 30,
    link: "",
    priority: 2,
    note: "Свободная, широкие штаны"
  },
  {
    emoji: "🧴",
    title: "Духи Gisada Ambassador Intense",
    price: 110,
    link: "",
    priority: 2,
    note: "Eau de Parfum, 100 мл"
  },
  {
    emoji: "⌚",
    title: "Apple Watch",
    price: 450,
    link: "",
    priority: 2,
    note: "Чёрные (корпус и ремешок)"
  },
  {
    emoji: "✝️",
    title: "Золотая подвеска-крестик",
    price: 120,
    link: "",
    priority: 2,
    note: "К моей цепочке"
  },
  {
    emoji: "✈️",
    title: "Путешествие куда-нибудь",
    price: null,
    link: "",
    priority: 2,
    note: "Подойдёт подарочная карта airBaltic или другой авиакомпании / турагентства, на любую сумму"
  },
  {
    emoji: "🧦",
    title: "Носки Nike",
    price: 18,
    link: "",
    priority: 2,
    note: "Чёрные и белые"
  },
  {
    emoji: "🧱",
    title: "Какое-нибудь LEGO",
    price: null,
    link: "",
    priority: 2,
    note: "Любой набор на выбор дарящего"
  },
  {
    emoji: "🩴",
    title: "Домашние тапочки",
    price: 25,
    link: "",
    priority: 2,
    note: ""
  },
  {
    emoji: "🎮",
    title: "PlayStation 5",
    price: 500,
    link: "",
    priority: 2,
    note: ""
  },
  {
    emoji: "⚔️",
    title: "Игра Ghost of Tsushima",
    price: 40,
    link: "",
    priority: 2,
    note: "Director's Cut, для PlayStation (лучше PS5, но подойдёт и PS4)"
  },
  {
    emoji: "📿",
    title: "Браслеты",
    price: null,
    link: "",
    priority: 2,
    note: "Красивые, классные, стильные, супер-пупер браслеты"
  },
  {
    emoji: "🎟️",
    title: "Подарочная карта на прикольные активности",
    price: null,
    link: "",
    priority: 2,
    note: "Например: картинг, квест-комната, VR-клуб, батутный парк, аэротруба, мастер-класс по лепке из глины (керамика) — на любую сумму"
  }
];
