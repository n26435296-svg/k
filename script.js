/* ==========================================================================
   N.stars — script.js
   Shared by every page. Plain JavaScript, no libraries, no globals.

   Sections:
   1. Config            — Telegram username, storage keys
   2. Catalog data      — prices (edit here), optional product images
   3. Translations      — uz / en / ru
   4. Helpers           — formatting, Telegram links, product text
   5. Rendering         — product cards and SVG glyphs
   6. Features          — theme, language, menu, filter, 3D star, click stars,
                          snowfall, New Year countdown, reveal
   7. Start-up
   ========================================================================== */

(() => {
  "use strict";

  /* 1. Config ------------------------------------------------------------ */
  const CONFIG = {
    // CHANGE THIS: your Telegram username without "@". All order links use it.
    telegramUsername: "Nazarbek1777",
    instagramUrl: "https://instagram.com/nstars.uz",
    storage: { theme: "nstars-theme", lang: "nstars-lang", snow: "nstars-snow" },
    languages: ["uz", "en", "ru"],
    defaultLang: "uz",
  };

  /* 2. Catalog data ------------------------------------------------------ */
  // Rows are [amount, old price, price] — prices in so'm.
  const STARS_ROWS = [
    [50, 13990, 12000],
    [75, 18490, 17600],
    [100, 24000, 23000],
    [150, 34590, 33590],
    [200, 45390, 44390],
    [250, 56190, 55590],
    [350, 79790, 77790],
    [500, 111190, 110190],
  ];

  // Rows are [key, old price, price]. The key also names the translation "gift.<key>".
  const GIFT_ROWS = [
    ["heart", 7790, 6000],
    ["bear", 7790, 6000],
    ["box", 9090, 8000],
    ["rose", 9090, 8000],
    ["cake", 14990, 13000],
    ["bouquet", 14990, 13000],
    ["rocket", 14990, 13000],
    ["champagne", 14990, 13000],
    ["trophy", 27000, 25000],
    ["ring", 27000, 25000],
    ["diamond", 27000, 25000],
  ];

  // Rows are [months, old price, price].
  const PREMIUM_ROWS = [
    [3, 164690, 159690],
    [6, 219690, 214690],
    [12, 398390, 393390],
  ];

  // Rows are [GOLD amount, price].
  const STANDOFF_ROWS = [
    [100, 15000],
    [300, 38000],
    [500, 64000],
    [750, 94000],
    [1000, 124000],
    [1500, 184000],
    [2000, 244000],
    [3000, 334000],
    [5000, 554000],
    [10000, 1110000],
  ];

  // `image` is empty on purpose: put a path like "img/stars-100.png" there and
  // the card shows that picture instead of the built-in SVG icon.
  const PRODUCTS = [
    ...STARS_ROWS.map(([amount, oldPrice, price]) => ({
      id: `stars-${amount}`,
      category: "stars",
      amount,
      oldPrice,
      price,
      badge: amount === 250 ? "popular" : null,
      image: "",
    })),
    ...GIFT_ROWS.map(([key, oldPrice, price]) => ({
      id: `gift-${key}`,
      category: "gifts",
      key,
      oldPrice,
      price,
      badge: null,
      image: "",
    })),
    ...PREMIUM_ROWS.map(([months, oldPrice, price]) => ({
      id: `premium-${months}`,
      category: "premium",
      months,
      oldPrice,
      price,
      badge: months === 12 ? "best" : null,
      image: "",
    })),
    ...STANDOFF_ROWS.map(([amount, price]) => ({
      id: `standoff-${amount}`,
      category: "standoff",
      amount,
      oldPrice: null,
      price,
      badge: null,
      image: "",
    })),
  ];

  const CATEGORIES = ["stars", "gifts", "premium", "standoff"];

  /* 3. Translations ------------------------------------------------------ */
  /* I18N:START */
  const I18N = {
    uz: {
      "skip": "Asosiy mazmunga o'tish",
      "meta.index.title": "N.stars — Telegram Stars, Premium va Standoff 2 GOLD xaridi",
      "meta.index.description": "N.stars do'konida Telegram Stars, Gifts, Premium va Standoff 2 GOLD'ni aniq narxlarda xarid qiling. Buyurtma Telegram orqali, tayyor matn bilan.",
      "meta.services.title": "Xizmatlar va narxlar — N.stars",
      "meta.services.description": "Telegram Stars, Gifts, Premium va Standoff 2 GOLD narxlari. Mahsulotni tanlang va buyurtmani Telegramda tasdiqlang.",
      "nav.label": "Asosiy menyu",
      "nav.menu": "Menyu",
      "nav.home": "Bosh sahifa",
      "nav.services": "Xizmatlar",
      "nav.cabinet": "Kabinet",
      "meta.cabinet.title": "Shaxsiy kabinet — N.stars",
      "meta.cabinet.description": "Buyurtmalaringiz, balansingiz va do'st bonuslari.",
      "nav.faq": "FAQ",
      "cta.order": "Buyurtma berish",
      "theme.toggle": "To'q rejim",
      "lang.label": "Tilni tanlash",
      "brand.label": "N.stars — bosh sahifa",
      "help.label": "Yordam",
      "help.message": "Assalomu alaykum! N.stars saytida yordam kerak.",
      "snow.toggle": "Qor yog'ishi",
      "newyear.eyebrow": "Yangi yil arafasida",
      "newyear.title": "{year}-yilgacha qoldi",
      "newyear.text": "Sovg'alarni oldindan tanlab qo'ying: Telegram Gifts, Stars va Premium bir joyda.",
      "newyear.cta": "Sovg'alarni ko'rish",
      "newyear.clock": "Yangi yilgacha qolgan vaqt",
      "newyear.done.title": "Yangi yil muborak!",
      "newyear.done.text": "N.stars sizni yangi yil bilan tabriklaydi!",
      "count.days": "kun",
      "count.hours": "soat",
      "count.minutes": "daqiqa",
      "count.seconds": "soniya",
      "currency": "so'm",

      "hero.eyebrow": "Telegram va Standoff 2 xaridlari",
      "hero.title": "Stars, Premium va GOLD — bir joyda, aniq narxlarda",
      "hero.text": "Mahsulotni tanlang va «Buyurtma berish» tugmasini bosing — Telegramda tayyor matn bilan operator chatiga o'tasiz.",
      "hero.cta2": "Savollar va javoblar",
      "hero.point1": "Buyurtma Telegram orqali",
      "hero.point2": "Narxlar oldindan ko'rinadi",
      "hero.point3": "Chegirmali narxlar",
      "hero.imageAlt": "Dumaloq qora oynada aylanib turgan uch o'lchamli oltin yulduz",
      "hero.note.title": "Tayyor buyurtma matni",
      "hero.note.text": "Mahsulot va narx chatga o'zi tushadi.",



      "faq.title": "Ko'p so'raladigan savollar",
      "faq.lead": "Topa olmagan javobingiz bo'lsa, operatorga Telegramda yozing.",
      "faq.1.q": "Buyurtmani qanday beraman?",
      "faq.1.a": "Xizmatlar sahifasida mahsulotni tanlab, «Buyurtma berish» tugmasini bosing. Telegram ochiladi va buyurtma matni tayyor bo'ladi — faqat yuborishingiz kerak.",
      "faq.2.q": "To'lov qanday amalga oshiriladi?",
      "faq.2.a": "To'lov usuli va rekvizitlarni operator buyurtmangizni ko'rib chiqqach, Telegram chatida yuboradi.",
      "faq.3.q": "Buyurtma qancha vaqtda yetkaziladi?",
      "faq.3.a": "To'lov tasdiqlangach operator buyurtmani imkon qadar tez bajaradi. Aniq vaqtni chatda aytib beradi.",
      "faq.4.q": "Stars va Gifts nima uchun kerak?",
      "faq.4.a": "Stars — Telegramdagi ichki valyuta: kanal obunalari, mini-ilovalar va raqamli tovarlar uchun to'lov. Gifts — do'stlaringizga yuboriladigan animatsion sovg'alar.",
      "faq.5.q": "Standoff 2 GOLD'ni qanday olaman?",
      "faq.5.a": "Buyurtma chatida o'yindagi ID raqamingizni yozasiz, operator keyingi qadamlarni shu yerning o'zida tushuntiradi. Hisobingiz parolini hech kimga bermang.",

      "contact.direct.link": "Telegramda yozish",

      "footer.about": "Telegram Stars, Gifts, Premium va Standoff 2 GOLD xaridi.",
      "footer.menu": "Sahifalar",
      "footer.contact": "Aloqa",
      "footer.contactText": "Buyurtmalar va savollar — Telegram orqali.",
      "footer.social": "Ijtimoiy tarmoqlar",
      "footer.rights": "Barcha huquqlar himoyalangan.",

      "services.title": "Xizmatlar va narxlar",
      "services.lead": "Mahsulotni tanlang va «Buyurtma berish» tugmasini bosing — Telegramda tayyor matn bilan chat ochiladi.",
      "services.cta.title": "Kerakli mahsulotni topa olmadingizmi?",
      "services.cta.text": "Operatorga Telegramda yozing — mavjud variantlarni aytib beramiz.",
      "services.noscript": "Mahsulotlar ro'yxatini ko'rish uchun JavaScript'ni yoqing yoki operatorga Telegramda yozing.",
      "filter.label": "Toifa bo'yicha filtr",
      "filter.all": "Barchasi",
      "filter.stars": "Telegram Stars",
      "filter.gifts": "Telegram Gifts",
      "filter.premium": "Telegram Premium",
      "filter.standoff": "Standoff 2",
      "filter.count": "{n} ta mahsulot",
      "group.stars.text": "Telegramdagi ichki valyuta: obunalar, mini-ilovalar va sovg'alar uchun to'lov.",
      "group.gifts.text": "Telegramda do'stlaringizga yuboradigan animatsion sovg'alar.",
      "group.premium.text": "Reklamasiz, 4 GB gacha fayl, tezroq yuklash, eksklyuziv stikerlar va boshqalar.",
      "group.standoff.text": "O'yin ichidagi valyuta — GOLD. Miqdorni tanlang, ID'ingizni chatda yozasiz.",

      "product.stars.desc": "Telegram hisobingiz uchun {n} Stars.",
      "product.gifts.desc": "Telegramda yuboriladigan «{name}» sovg'asi.",
      "product.premium.desc": "Reklamasiz, 4 GB fayl, tezroq yuklash. Oyiga {price}.",
      "product.standoff.desc": "Standoff 2 hisobingiz uchun {n} GOLD.",
      "badge.popular": "Ommabop",
      "badge.best": "Eng foydali",
      "premium.m3": "3 oy",
      "premium.m6": "6 oy",
      "premium.m12": "12 oy",
      "gift.heart": "Yurak",
      "gift.bear": "Ayiqcha",
      "gift.box": "Sovg'a qutisi",
      "gift.rose": "Atirgul",
      "gift.cake": "Tort",
      "gift.bouquet": "Guldasta",
      "gift.rocket": "Raketa",
      "gift.champagne": "Shampan",
      "gift.trophy": "Kubok",
      "gift.ring": "Uzuk",
      "gift.diamond": "Olmos",

      "order.greeting": "Assalomu alaykum! N.stars saytidan buyurtma bermoqchiman.",
      "order.product": "Mahsulot",
      "order.price": "Narx",
      "order.field.telegram": "Telegram username: @",
      "order.field.standoff": "Standoff 2 ID: ",
    },

    en: {
      "skip": "Skip to main content",
      "meta.index.title": "N.stars — Buy Telegram Stars, Premium and Standoff 2 GOLD",
      "meta.index.description": "Buy Telegram Stars, Gifts, Premium and Standoff 2 GOLD at clear prices. Order in Telegram with a ready-made message.",
      "meta.services.title": "Services and prices — N.stars",
      "meta.services.description": "Prices for Telegram Stars, Gifts, Premium and Standoff 2 GOLD. Pick a product and confirm your order in Telegram.",
      "nav.label": "Main menu",
      "nav.menu": "Menu",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.cabinet": "Account",
      "meta.cabinet.title": "My account — N.stars",
      "meta.cabinet.description": "Your orders, balance and friend bonuses.",
      "nav.faq": "FAQ",
      "cta.order": "Order now",
      "theme.toggle": "Dark mode",
      "lang.label": "Choose language",
      "brand.label": "N.stars — home",
      "help.label": "Help",
      "help.message": "Hello! I need help on the N.stars site.",
      "snow.toggle": "Snowfall",
      "newyear.eyebrow": "New Year is coming",
      "newyear.title": "Time left until {year}",
      "newyear.text": "Pick gifts in advance: Telegram Gifts, Stars and Premium in one place.",
      "newyear.cta": "Browse gifts",
      "newyear.clock": "Time left until the New Year",
      "newyear.done.title": "Happy New Year!",
      "newyear.done.text": "N.stars wishes you a happy New Year!",
      "count.days": "day|days",
      "count.hours": "hour|hours",
      "count.minutes": "minute|minutes",
      "count.seconds": "second|seconds",
      "currency": "UZS",

      "hero.eyebrow": "Telegram and Standoff 2 purchases",
      "hero.title": "Stars, Premium and GOLD — in one place, at clear prices",
      "hero.text": "Pick a product and press “Order now” — you land in the operator's Telegram chat with the message already written.",
      "hero.cta2": "Questions & answers",
      "hero.point1": "Orders through Telegram",
      "hero.point2": "Prices shown upfront",
      "hero.point3": "Discounted prices",
      "hero.imageAlt": "A three-dimensional golden star spinning inside a round black window",
      "hero.note.title": "Ready-made order message",
      "hero.note.text": "The product and price are filled in for you.",



      "faq.title": "Frequently asked questions",
      "faq.lead": "Can't find your answer? Write to the operator in Telegram.",
      "faq.1.q": "How do I place an order?",
      "faq.1.a": "On the services page choose a product and press “Order now”. Telegram opens with the order message ready — you only need to send it.",
      "faq.2.q": "How do I pay?",
      "faq.2.a": "After reviewing your order, the operator sends the payment method and details in the Telegram chat.",
      "faq.3.q": "How long does delivery take?",
      "faq.3.a": "Once payment is confirmed the operator completes the order as quickly as possible and tells you the exact time in the chat.",
      "faq.4.q": "What are Stars and Gifts for?",
      "faq.4.a": "Stars are Telegram's in-app currency: they pay for channel subscriptions, mini apps and digital goods. Gifts are animated presents you can send to friends.",
      "faq.5.q": "How do I get Standoff 2 GOLD?",
      "faq.5.a": "In the order chat you write your in-game ID and the operator explains the next steps right there. Never share your account password with anyone.",

      "contact.direct.link": "Write on Telegram",

      "footer.about": "Telegram Stars, Gifts, Premium and Standoff 2 GOLD purchases.",
      "footer.menu": "Pages",
      "footer.contact": "Contact",
      "footer.contactText": "Orders and questions — via Telegram.",
      "footer.social": "Social media",
      "footer.rights": "All rights reserved.",

      "services.title": "Services and prices",
      "services.lead": "Choose a product and press “Order now” — Telegram opens a chat with the message already written.",
      "services.cta.title": "Can't find the product you need?",
      "services.cta.text": "Write to the operator in Telegram and we'll tell you what is available.",
      "services.noscript": "Enable JavaScript to see the product list, or write to the operator in Telegram.",
      "filter.label": "Filter by category",
      "filter.all": "All",
      "filter.stars": "Telegram Stars",
      "filter.gifts": "Telegram Gifts",
      "filter.premium": "Telegram Premium",
      "filter.standoff": "Standoff 2",
      "filter.count": "{n} products",
      "group.stars.text": "Telegram's in-app currency: pay for subscriptions, mini apps and gifts.",
      "group.gifts.text": "Animated gifts you send to friends inside Telegram.",
      "group.premium.text": "No ads, files up to 4 GB, faster downloads, exclusive stickers and more.",
      "group.standoff.text": "The in-game currency — GOLD. Pick an amount and write your ID in the chat.",

      "product.stars.desc": "{n} Stars for your Telegram account.",
      "product.gifts.desc": "The “{name}” gift to send in Telegram.",
      "product.premium.desc": "No ads, 4 GB files, faster downloads. {price} per month.",
      "product.standoff.desc": "{n} GOLD for your Standoff 2 account.",
      "badge.popular": "Popular",
      "badge.best": "Best value",
      "premium.m3": "3 months",
      "premium.m6": "6 months",
      "premium.m12": "12 months",
      "gift.heart": "Heart",
      "gift.bear": "Teddy bear",
      "gift.box": "Gift box",
      "gift.rose": "Rose",
      "gift.cake": "Cake",
      "gift.bouquet": "Bouquet",
      "gift.rocket": "Rocket",
      "gift.champagne": "Champagne",
      "gift.trophy": "Trophy",
      "gift.ring": "Ring",
      "gift.diamond": "Diamond",

      "order.greeting": "Hello! I'd like to place an order from the N.stars site.",
      "order.product": "Product",
      "order.price": "Price",
      "order.field.telegram": "Telegram username: @",
      "order.field.standoff": "Standoff 2 ID: ",
    },

    ru: {
      "skip": "Перейти к основному содержимому",
      "meta.index.title": "N.stars — Telegram Stars, Premium и GOLD для Standoff 2",
      "meta.index.description": "Покупайте Telegram Stars, Gifts, Premium и GOLD для Standoff 2 по понятным ценам. Заказ в Telegram с готовым текстом.",
      "meta.services.title": "Услуги и цены — N.stars",
      "meta.services.description": "Цены на Telegram Stars, Gifts, Premium и GOLD для Standoff 2. Выберите товар и подтвердите заказ в Telegram.",
      "nav.label": "Главное меню",
      "nav.menu": "Меню",
      "nav.home": "Главная",
      "nav.services": "Услуги",
      "nav.cabinet": "Кабинет",
      "meta.cabinet.title": "Личный кабинет — N.stars",
      "meta.cabinet.description": "Ваши заказы, баланс и бонусы за друзей.",
      "nav.faq": "FAQ",
      "cta.order": "Заказать",
      "theme.toggle": "Тёмная тема",
      "lang.label": "Выбор языка",
      "brand.label": "N.stars — главная",
      "help.label": "Помощь",
      "help.message": "Здравствуйте! Мне нужна помощь на сайте N.stars.",
      "snow.toggle": "Снегопад",
      "newyear.eyebrow": "Скоро Новый год",
      "newyear.title": "До {year} года осталось",
      "newyear.text": "Выберите подарки заранее: Telegram Gifts, Stars и Premium в одном месте.",
      "newyear.cta": "Смотреть подарки",
      "newyear.clock": "Время до Нового года",
      "newyear.done.title": "С Новым годом!",
      "newyear.done.text": "N.stars поздравляет вас с Новым годом!",
      "count.days": "день|дня|дней",
      "count.hours": "час|часа|часов",
      "count.minutes": "минута|минуты|минут",
      "count.seconds": "секунда|секунды|секунд",
      "currency": "сум",

      "hero.eyebrow": "Покупки для Telegram и Standoff 2",
      "hero.title": "Stars, Premium и GOLD — в одном месте, по понятным ценам",
      "hero.text": "Выберите товар и нажмите «Заказать» — вы попадёте в чат оператора в Telegram с уже готовым текстом.",
      "hero.cta2": "Вопросы и ответы",
      "hero.point1": "Заказ через Telegram",
      "hero.point2": "Цены видны заранее",
      "hero.point3": "Цены со скидкой",
      "hero.imageAlt": "Объёмная золотая звезда вращается в круглом чёрном окне",
      "hero.note.title": "Готовый текст заказа",
      "hero.note.text": "Товар и цена подставляются сами.",



      "faq.title": "Частые вопросы",
      "faq.lead": "Не нашли ответ? Напишите оператору в Telegram.",
      "faq.1.q": "Как сделать заказ?",
      "faq.1.a": "На странице услуг выберите товар и нажмите «Заказать». Откроется Telegram с готовым текстом заказа — останется только отправить.",
      "faq.2.q": "Как происходит оплата?",
      "faq.2.a": "После проверки заказа оператор пришлёт способ оплаты и реквизиты в чате Telegram.",
      "faq.3.q": "Как быстро выполняется заказ?",
      "faq.3.a": "После подтверждения оплаты оператор выполнит заказ как можно скорее и назовёт точное время в чате.",
      "faq.4.q": "Для чего нужны Stars и Gifts?",
      "faq.4.a": "Stars — внутренняя валюта Telegram: ею платят за подписки на каналы, мини-приложения и цифровые товары. Gifts — анимированные подарки, которые можно отправлять друзьям.",
      "faq.5.q": "Как получить GOLD для Standoff 2?",
      "faq.5.a": "В чате заказа вы пишете свой игровой ID, а оператор объяснит дальнейшие шаги там же. Никому не передавайте пароль от аккаунта.",

      "contact.direct.link": "Написать в Telegram",

      "footer.about": "Покупка Telegram Stars, Gifts, Premium и GOLD для Standoff 2.",
      "footer.menu": "Страницы",
      "footer.contact": "Контакты",
      "footer.contactText": "Заказы и вопросы — через Telegram.",
      "footer.social": "Соцсети",
      "footer.rights": "Все права защищены.",

      "services.title": "Услуги и цены",
      "services.lead": "Выберите товар и нажмите «Заказать» — Telegram откроет чат с уже готовым текстом.",
      "services.cta.title": "Не нашли нужный товар?",
      "services.cta.text": "Напишите оператору в Telegram — подскажем, что есть в наличии.",
      "services.noscript": "Включите JavaScript, чтобы увидеть список товаров, или напишите оператору в Telegram.",
      "filter.label": "Фильтр по категории",
      "filter.all": "Все",
      "filter.stars": "Telegram Stars",
      "filter.gifts": "Telegram Gifts",
      "filter.premium": "Telegram Premium",
      "filter.standoff": "Standoff 2",
      "filter.count": "Товаров: {n}",
      "group.stars.text": "Внутренняя валюта Telegram: оплата подписок, мини-приложений и подарков.",
      "group.gifts.text": "Анимированные подарки, которые вы отправляете друзьям в Telegram.",
      "group.premium.text": "Без рекламы, файлы до 4 ГБ, быстрая загрузка, эксклюзивные стикеры и многое другое.",
      "group.standoff.text": "Игровая валюта — GOLD. Выберите объём и напишите свой ID в чате.",

      "product.stars.desc": "{n} Stars на ваш аккаунт Telegram.",
      "product.gifts.desc": "Подарок «{name}» для отправки в Telegram.",
      "product.premium.desc": "Без рекламы, файлы до 4 ГБ, быстрая загрузка. {price} в месяц.",
      "product.standoff.desc": "{n} GOLD для вашего аккаунта Standoff 2.",
      "badge.popular": "Популярное",
      "badge.best": "Самый выгодный",
      "premium.m3": "3 месяца",
      "premium.m6": "6 месяцев",
      "premium.m12": "12 месяцев",
      "gift.heart": "Сердце",
      "gift.bear": "Мишка",
      "gift.box": "Подарочная коробка",
      "gift.rose": "Роза",
      "gift.cake": "Торт",
      "gift.bouquet": "Букет",
      "gift.rocket": "Ракета",
      "gift.champagne": "Шампанское",
      "gift.trophy": "Кубок",
      "gift.ring": "Кольцо",
      "gift.diamond": "Алмаз",

      "order.greeting": "Здравствуйте! Хочу сделать заказ на сайте N.stars.",
      "order.product": "Товар",
      "order.price": "Цена",
      "order.field.telegram": "Username в Telegram: @",
      "order.field.standoff": "ID в Standoff 2: ",
    },
  };
  /* I18N:END */

  /* 4. State and helpers ------------------------------------------------- */
  const root = document.documentElement;
  const state = {
    lang: CONFIG.defaultLang,
    theme: "light",
    filter: "all",
    page: "index",
  };

  // Features that draw their own text (the countdown) re-render when the language changes
  const languageListeners = [];

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Private mode or blocked storage: the choice just won't be remembered. */
    }
  }

  function t(key, params = {}) {
    const template = (I18N[state.lang] && I18N[state.lang][key]) || I18N[CONFIG.defaultLang][key] || key;
    return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  }

  function formatPrice(value) {
    return `${formatNumber(value)}\u00A0${t("currency")}`;
  }

  function monthlyPrice(product) {
    return Math.round(product.price / product.months);
  }

  function telegramUrl(text) {
    const base = `https://t.me/${CONFIG.telegramUsername}`;
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  }

  function productName(product) {
    switch (product.category) {
      case "stars":
        return `${product.amount} Stars`;
      case "gifts":
        return t(`gift.${product.key}`);
      case "premium":
        return t(`premium.m${product.months}`);
      default:
        return `${formatNumber(product.amount)} GOLD`;
    }
  }

  function productDescription(product) {
    switch (product.category) {
      case "stars":
        return t("product.stars.desc", { n: product.amount });
      case "gifts":
        return t("product.gifts.desc", { name: productName(product) });
      case "premium":
        return t("product.premium.desc", { price: formatPrice(monthlyPrice(product)) });
      default:
        return t("product.standoff.desc", { n: formatNumber(product.amount) });
    }
  }

  function buildOrderMessage(product) {
    const field = product.category === "standoff" ? "order.field.standoff" : "order.field.telegram";
    return [
      t("order.greeting"),
      "",
      `${t("order.product")}: ${t(`filter.${product.category}`)} — ${productName(product)}`,
      `${t("order.price")}: ${formatPrice(product.price)}`,
      "",
      t(field),
    ].join("\n");
  }

  /* 5. Rendering: SVG glyphs and product cards --------------------------- */
  const SVG_OPEN = '<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true" focusable="false">';

  const GIFT_GLYPHS = {
    heart: '<path d="M24 41S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23z"/>',
    bear:
      '<circle cx="24" cy="27" r="13"/><circle cx="14" cy="13" r="5"/><circle cx="34" cy="13" r="5"/>' +
      '<ellipse cx="24" cy="32" rx="4.5" ry="3.2"/><path d="M19 24h.01M29 24h.01"/>',
    box:
      '<rect x="8" y="20" width="32" height="20" rx="2"/><rect x="6" y="14" width="36" height="6" rx="2"/>' +
      '<path d="M24 14v26M24 14c-4-8-12-7-11-3 1 3 7 3 11 3zm0 0c4-8 12-7 11-3-1 3-7 3-11 3z"/>',
    rose:
      '<path d="M24 24v18M24 34c-5 0-8-3-8-6M24 37c4 0 7-2 8-5"/>' +
      '<path d="M24 24c-7 0-11-5-10-12 4 0 7 1 10 4 3-3 6-4 10-4 1 7-3 12-10 12z"/>',
    cake:
      '<path d="M9 40h30M11 40V28h26v12M11 33c4 3 7-3 13 0s9-3 13 0M24 28v-8"/>' +
      '<path d="M24 12c-2 3-2 5 0 7 2-2 2-4 0-7z"/>',
    bouquet:
      '<circle cx="14" cy="14" r="5"/><circle cx="34" cy="14" r="5"/><circle cx="24" cy="9" r="5"/>' +
      '<path d="M15 19l9 18M33 19l-9 18M24 14v23M17 38h14l-3 6h-8z"/>',
    rocket:
      '<path d="M24 5c7 5 9 13 8 22H16c-1-9 1-17 8-22z"/><circle cx="24" cy="17" r="3"/>' +
      '<path d="M16 27l-6 7 7-1M32 27l6 7-7-1M21 31l3 10 3-10"/>',
    champagne:
      '<path d="M21 5h6v11l4 8v18H17V24l4-8zM17 31h14"/>',
    trophy:
      '<path d="M15 8h18v10a9 9 0 0 1-18 0zM15 11H8c0 6 3 9 7 9M33 11h7c0 6-3 9-7 9M24 27v8"/>' +
      '<path d="M19 35h10v5H19zM15 42h18"/>',
    ring: '<circle cx="24" cy="30" r="11"/><path d="M18 12l3-5h6l3 5-6 6z"/>',
    diamond: '<path d="M13 8h22l7 10-18 22L6 18zM6 18h36M18 8l-3 10 9 22 9-22-3-10"/>',
  };

  function starPoints(cx, cy, outer) {
    const inner = outer * 0.42;
    const points = [];
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? outer : inner;
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      points.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`);
    }
    return points.join(" ");
  }

  function starsGlyph(amount) {
    const tier = amount <= 75 ? 1 : amount <= 200 ? 2 : 3;
    const layouts = {
      1: [[24, 25, 16]],
      2: [[16, 30, 12], [31, 21, 13]],
      3: [[14, 31, 10], [34, 31, 10], [24, 18, 13]],
    };
    const stars = layouts[tier]
      .map(([x, y, r]) => `<polygon points="${starPoints(x, y, r)}" fill="currentColor" fill-opacity="0.22"/>`)
      .join("");
    return `${SVG_OPEN}${stars}</svg>`;
  }

  function premiumGlyph(months) {
    return (
      `${SVG_OPEN}<circle cx="24" cy="24" r="19"/>` +
      `<polygon points="${starPoints(24, 13, 5)}" fill="currentColor" stroke-width="1.5"/>` +
      `<text x="24" y="35" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor" stroke="none">${months}</text></svg>`
    );
  }

  function standoffGlyph(amount) {
    const tier = amount <= 300 ? 1 : amount <= 1000 ? 2 : 3;
    const layouts = { 1: [[24, 24]], 2: [[17, 25], [31, 23]], 3: [[14, 30], [34, 30], [24, 18]] };
    const coins = layouts[tier]
      .map(
        ([x, y]) =>
          `<circle class="glyph__coin" cx="${x}" cy="${y}" r="11"/>` +
          `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" stroke="none">G</text>`
      )
      .join("");
    return `${SVG_OPEN}${coins}</svg>`;
  }

  function productGlyph(product) {
    switch (product.category) {
      case "stars":
        return starsGlyph(product.amount);
      case "gifts":
        return `${SVG_OPEN}${GIFT_GLYPHS[product.key]}</svg>`;
      case "premium":
        return premiumGlyph(product.months);
      default:
        return standoffGlyph(product.amount);
    }
  }

  function renderMedia(product, name) {
    if (product.image) {
      return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(name)}" width="96" height="96" loading="lazy">`;
    }
    return window.NSTARS_ART ? window.NSTARS_ART.render(product) : productGlyph(product);
  }

  function renderCard(product) {
    const name = productName(product);
    const badge = product.badge
      ? `<span class="product-card__badge">${escapeHtml(t(`badge.${product.badge}`))}</span>`
      : "";
    const oldPrice = product.oldPrice
      ? `<s class="price__old">${escapeHtml(formatPrice(product.oldPrice))}</s>`
      : "";

    return `
      <article class="product-card" data-product="${product.id}">
        <div class="product-card__media product-card__media--${product.category}">${renderMedia(product, name)}</div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <p class="product-card__tag">${escapeHtml(t(`filter.${product.category}`))}</p>
            ${badge}
          </div>
          <h3 class="product-card__name">${escapeHtml(name)}</h3>
          <p class="product-card__desc">${escapeHtml(productDescription(product))}</p>
        </div>
        <div class="product-card__foot">
          <p class="price">${oldPrice}<strong class="price__now">${escapeHtml(formatPrice(product.price))}</strong></p>
          <a class="btn btn--primary" href="${escapeHtml(telegramUrl(buildOrderMessage(product)))}" target="_blank" rel="noopener">
            ${escapeHtml(t("cta.order"))}<span class="visually-hidden">: ${escapeHtml(name)}</span>
          </a>
        </div>
      </article>`;
  }

  function renderCatalog() {
    $$("[data-grid]").forEach((grid) => {
      const items = PRODUCTS.filter((product) => product.category === grid.dataset.grid);
      grid.innerHTML = items.map(renderCard).join("");
    });
    if (window.NSTARS_ART) window.NSTARS_ART.watch();
    updateCount();
  }

  function updateCount() {
    const counter = $("[data-filter-count]");
    if (!counter) return;
    const total =
      state.filter === "all"
        ? PRODUCTS.length
        : PRODUCTS.filter((product) => product.category === state.filter).length;
    counter.textContent = t("filter.count", { n: total });
  }

  /* 6. Features ---------------------------------------------------------- */

  /* Theme */
  function resolveInitialTheme() {
    const stored = readStorage(CONFIG.storage.theme);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    state.theme = theme;
    root.setAttribute("data-theme", theme);
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#0f1217" : "#f6f4ef");
    const toggle = $("[data-theme-toggle]");
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
  }

  function initThemeToggle() {
    const toggle = $("[data-theme-toggle]");
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(state.theme === "dark"));
    toggle.addEventListener("click", () => {
      const next = state.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      writeStorage(CONFIG.storage.theme, next);
    });
  }

  /* Language */
  function resolveInitialLang() {
    const stored = readStorage(CONFIG.storage.lang);
    if (CONFIG.languages.includes(stored)) return stored;
    const browser = (navigator.language || "").slice(0, 2).toLowerCase();
    return CONFIG.languages.includes(browser) ? browser : CONFIG.defaultLang;
  }

  function translateDom() {
    $$("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    $$("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":").map((part) => part.trim());
        if (attribute && key) element.setAttribute(attribute, t(key));
      });
    });

    const title = t(`meta.${state.page}.title`);
    const description = t(`meta.${state.page}.description`);
    document.title = title;
    [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
    ].forEach(([selector, value]) => {
      const meta = $(selector);
      if (meta) meta.setAttribute("content", value);
    });
  }

  function updateTelegramLinks() {
    $$("[data-tg]").forEach((link) => {
      link.href = telegramUrl("");
    });
    $$("[data-help]").forEach((link) => {
      link.href = telegramUrl(t("help.message"));
    });
    $$("[data-instagram]").forEach((link) => {
      link.href = CONFIG.instagramUrl;
    });
  }

  function updateLangButtons() {
    $$("[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
    });
  }

  function applyLanguage(lang) {
    state.lang = lang;
    root.lang = lang;
    translateDom();
    renderCatalog();
    updateTelegramLinks();
    updateLangButtons();
    languageListeners.forEach((listener) => listener());
  }

  function initLanguageSwitch() {
    $$("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        const lang = button.dataset.lang;
        if (!CONFIG.languages.includes(lang) || lang === state.lang) return;
        writeStorage(CONFIG.storage.lang, lang);
        applyLanguage(lang);
      });
    });
  }

  /* Mobile menu */
  function initMenu() {
    const toggle = $("[data-nav-toggle]");
    const nav = $("#site-nav");
    if (!toggle || !nav) return;

    const desktop = window.matchMedia("(min-width: 64rem)");

    function setOpen(open) {
      nav.dataset.open = String(open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", () => {
      setOpen(nav.dataset.open !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.dataset.open === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (nav.dataset.open === "true" && !event.target.closest(".site-header__inner")) setOpen(false);
    });

    desktop.addEventListener("change", (event) => {
      if (event.matches) setOpen(false);
    });
  }

  /* Services page: category filter */
  function applyFilter(filter) {
    state.filter = filter;
    $$("[data-group]").forEach((group) => {
      group.hidden = filter !== "all" && group.dataset.group !== filter;
    });
    $$("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
    updateCount();
    try {
      window.history.replaceState(null, "", filter === "all" ? window.location.pathname : `#${filter}`);
    } catch (error) {
      /* Some browsers block history changes on file:// — the filter still works. */
    }
  }

  function initFilter() {
    const buttons = $$("[data-filter]");
    if (!buttons.length) return;
    buttons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    });
    const fromHash = window.location.hash.replace("#", "");
    applyFilter(CATEGORIES.includes(fromHash) ? fromHash : "all");
  }

  /* 3D star in the hero window (canvas, no libraries) */
  const STAR3D = {
    inner: 0.5, // valley radius relative to the tip radius
    half: 0.07, // half thickness of the rim
    depth: 0.44, // how far the front and back points stick out (puffy star)
    camera: 3.6,
    still: 0.9, // time (s) used for the still frame when motion is reduced
    dust: 22,
  };

  const GOLD_DARK = [92, 54, 0];
  const GOLD_LIGHT = [255, 216, 112];

  function normalize(v) {
    const length = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / length, v[1] / length, v[2] / length];
  }

  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }

  function buildStarMesh() {
    const { inner, half, depth } = STAR3D;
    const vertices = [];
    for (let k = 0; k < 10; k += 1) {
      const radius = k % 2 === 0 ? 1 : inner;
      const angle = -Math.PI / 2 + (k * Math.PI) / 5;
      vertices.push([radius * Math.cos(angle), radius * Math.sin(angle), half]); // front ring 0-9
    }
    for (let k = 0; k < 10; k += 1) {
      vertices.push([vertices[k][0], vertices[k][1], -half]); // back ring 10-19
    }
    vertices.push([0, 0, depth]); // 20: front point
    vertices.push([0, 0, -depth]); // 21: back point

    const faces = [];
    for (let k = 0; k < 10; k += 1) {
      const next = (k + 1) % 10;
      faces.push([20, k, next]); // front
      faces.push([21, 10 + next, 10 + k]); // back
      faces.push([k, 10 + k, 10 + next, next]); // rim
    }
    return { vertices, faces };
  }

  function makeRotation(angleY, angleX, angleZ) {
    const [sy, cy, sx, cx, sz, cz] = [
      Math.sin(angleY), Math.cos(angleY), Math.sin(angleX), Math.cos(angleX), Math.sin(angleZ), Math.cos(angleZ),
    ];
    return (v) => {
      const x1 = v[0] * cy + v[2] * sy;
      const z1 = -v[0] * sy + v[2] * cy;
      const y2 = v[1] * cx - z1 * sx;
      const z2 = v[1] * sx + z1 * cx;
      return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
    };
  }

  function createStarScene(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const mesh = buildStarMesh();
    const light = normalize([-0.45, -0.55, 0.7]);
    const halfway = normalize([light[0], light[1], light[2] + 1]);
    const camera = [0, 0, STAR3D.camera];
    const dust = Array.from({ length: STAR3D.dust }, (_, i) => {
      // Fixed pseudo-random layout so every visit looks the same
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const b = Math.sin(i * 78.233) * 12543.1357;
      const angle = (a - Math.floor(a)) * Math.PI * 2;
      const radius = Math.sqrt(b - Math.floor(b)) * 0.92;
      return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, size: 0.7 + ((i * 7) % 5) * 0.35, speed: 0.8 + (i % 4) * 0.5, phase: i * 1.7 };
    });
    let size = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      const pixels = Math.max(1, Math.round(size * ratio));
      if (canvas.width !== pixels) {
        canvas.width = pixels;
        canvas.height = pixels;
      }
      ctx.setTransform(pixels / Math.max(size, 1), 0, 0, pixels / Math.max(size, 1), 0, 0);
    }

    function drawBackdrop(time) {
      const c = size / 2;
      const glow = ctx.createRadialGradient(c, c, 0, c, c, c * 0.95);
      glow.addColorStop(0, `rgba(227, 176, 75, ${0.26 + 0.05 * Math.sin(time * 1.6)})`);
      glow.addColorStop(1, "rgba(227, 176, 75, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = "rgba(227, 176, 75, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(c, c, c * 0.9, 0, Math.PI * 2);
      ctx.stroke();

      dust.forEach((d) => {
        const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * d.speed + d.phase));
        ctx.fillStyle = `rgba(255, 233, 180, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(c + d.x * c, c + d.y * c, d.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function shade(normal) {
      const diffuse = Math.max(0, dot(normal, light));
      const specular = Math.pow(Math.max(0, dot(normal, halfway)), 36);
      const t = 0.16 + 0.84 * diffuse;
      return GOLD_DARK.map((dark, i) => {
        const base = dark + (GOLD_LIGHT[i] - dark) * t;
        return Math.round(base + (255 - base) * Math.min(1, specular * 0.75));
      });
    }

    function draw(time) {
      if (!size) resize();
      ctx.clearRect(0, 0, size, size);
      drawBackdrop(time);

      // The turn slows down when the star faces us and speeds up when it is edge-on,
      // so its star shape stays readable for most of the spin.
      const turn = time * 0.9;
      const angle = turn - 0.42 * Math.sin(2 * turn);
      const rotate = makeRotation(angle, 0.42 + 0.1 * Math.sin(time * 0.6), -0.1);
      const scale = size * 0.3;
      const center = size / 2;
      const points = mesh.vertices.map((vertex) => {
        const r = rotate(vertex);
        const k = STAR3D.camera / (STAR3D.camera - r[2]);
        return { world: r, x: center + r[0] * k * scale, y: center + r[1] * k * scale };
      });

      const visible = [];
      mesh.faces.forEach((face) => {
        const p = face.map((index) => points[index]);
        const middle = [0, 0, 0].map((_, axis) => p.reduce((sum, point) => sum + point.world[axis], 0) / p.length);
        let normal = normalize(cross(
          [p[1].world[0] - p[0].world[0], p[1].world[1] - p[0].world[1], p[1].world[2] - p[0].world[2]],
          [p[2].world[0] - p[0].world[0], p[2].world[1] - p[0].world[1], p[2].world[2] - p[0].world[2]]
        ));
        if (dot(normal, middle) < 0) normal = normal.map((n) => -n); // always point outwards
        const toCamera = [camera[0] - middle[0], camera[1] - middle[1], camera[2] - middle[2]];
        if (dot(normal, toCamera) <= 0) return; // faces turned away are hidden
        visible.push({ p, depth: middle[2], normal });
      });

      visible.sort((a, b) => a.depth - b.depth);
      ctx.lineJoin = "round";
      ctx.lineWidth = 1;
      visible.forEach(({ p, normal }) => {
        const [r, g, b] = shade(normal);
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.strokeStyle = `rgba(${Math.round(r * 0.55)}, ${Math.round(g * 0.4)}, 0, 0.55)`;
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        for (let i = 1; i < p.length; i += 1) ctx.lineTo(p[i].x, p[i].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    }

    return { draw, resize };
  }

  function initStarScene() {
    const scene = $("[data-star-scene]");
    const canvas = scene && $("canvas", scene);
    if (!canvas) return;
    const star = createStarScene(canvas);
    if (!star) return; // keeps the static SVG fallback

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let onScreen = true;

    function loop(now) {
      star.draw(now / 1000);
      frame = window.requestAnimationFrame(loop);
    }

    function sync() {
      const animate = onScreen && !document.hidden && !reduced.matches;
      if (animate && !frame) {
        frame = window.requestAnimationFrame(loop);
      } else if (!animate) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        star.draw(STAR3D.still);
      }
    }

    scene.classList.add("orb--live");
    star.resize();

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        star.resize();
        if (!frame) star.draw(STAR3D.still);
      }).observe(canvas);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        sync();
      }).observe(scene);
    }
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
  }

  /* Click / tap stars: built with the Web Animations API, so they work
     even if the stylesheet is missing or out of date. */
  const BURST = { count: 9, max: 80 };

  function burstStarSvg() {
    return `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" aria-hidden="true" focusable="false"><polygon points="${starPoints(12, 12, 11.5)}"/></svg>`;
  }

  function spawnBurst(layer, x, y) {
    if (typeof Element.prototype.animate !== "function") return;
    const color = getComputedStyle(root).getPropertyValue("--color-accent").trim() || "#e3b04b";

    for (let i = 0; i < BURST.count; i += 1) {
      if (layer.childElementCount >= BURST.max) return;

      const size = 14 + Math.random() * 16;
      const angle = (Math.PI * 2 * i) / BURST.count + (Math.random() - 0.5) * 0.8;
      const distance = 44 + Math.random() * 60;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 16;
      const turn = (Math.random() - 0.5) * 420;

      const star = document.createElement("span");
      star.innerHTML = burstStarSvg();
      Object.assign(star.style, {
        position: "absolute",
        left: `${x - size / 2}px`,
        top: `${y - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        color,
        opacity: "0",
        filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45))",
      });
      layer.append(star);

      // Pop in, stay fully visible for a moment, then fade away
      const animation = star.animate(
        [
          { opacity: 0, transform: "translate(0, 0) scale(0.2) rotate(0deg)", easing: "ease-out" },
          { opacity: 1, offset: 0.16, transform: `translate(${dx * 0.55}px, ${dy * 0.55}px) scale(1.15) rotate(${turn * 0.3}deg)`, easing: "ease-out" },
          { opacity: 1, offset: 0.58, transform: `translate(${dx * 0.85}px, ${dy * 0.85}px) scale(1) rotate(${turn * 0.65}deg)`, easing: "ease-in" },
          { opacity: 0, transform: `translate(${dx}px, ${dy + 10}px) scale(0.5) rotate(${turn}deg)` },
        ],
        { duration: 1100 + Math.random() * 400, easing: "linear", fill: "forwards" }
      );
      animation.onfinish = () => star.remove();
      window.setTimeout(() => star.remove(), 2600);
    }
  }

  function initClickStars() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layer = document.createElement("div");
    layer.className = "star-burst-layer";
    layer.setAttribute("aria-hidden", "true");
    Object.assign(layer.style, {
      position: "fixed",
      inset: "0",
      zIndex: "200",
      overflow: "hidden",
      pointerEvents: "none",
    });
    document.body.append(layer);

    document.addEventListener("click", (event) => {
      // detail is 0 for keyboard-triggered clicks, which have no pointer position
      if (reduced.matches || event.detail === 0) return;
      spawnBurst(layer, event.clientX, event.clientY);
    });
  }

  /* Snowfall --------------------------------------------------------------
     A canvas of falling flakes. Snow settles on headings (word by word, on the
     real top of the letters) and on buttons. When a pile reaches its maximum
     height, parts of it slide off and fall away. Everything is drawn on one
     canvas laid over the page, so the page itself is never touched. */
  const SNOW = {
    cell: 3, // width of one pile column, px
    accumulate: 2.8, // how fast piles grow
    landChance: 0.6, // share of flakes that stay on a surface they cross
    slope: 1.5, // steepest allowed step between neighbouring columns, px
    shedAt: [0.74, 0.94], // pile fullness that triggers a slide (per element)
    gravity: 620, // px/s², for falling lumps
    maxStates: 140,
    targets: [
      { selector: "h1, h2", kind: "text" },
      { selector: ".btn, .chip, .help-link, .icon-btn, .lang-switch, .brand, .newyear__unit", kind: "box" },
    ],
  };
  const SNOW_KERNEL = [0.12, 0.35, 0.7, 1, 0.7, 0.35, 0.12];
  const WORD_CHAR = (() => {
    try {
      return new RegExp("[\\p{L}\\p{N}]", "u");
    } catch (error) {
      return /[A-Za-z0-9\u00C0-\uFFFF]/;
    }
  })();

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function createSnow(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const measureCtx = document.createElement("canvas").getContext("2d");
    const metricsCache = new Map();

    const flakes = [];
    const lumps = [];
    const states = new Map(); // element -> pile
    const stats = { sheds: 0 };
    let W = 0;
    let H = 0;
    let dpr = 1;
    let active = false;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let flakeAlpha = 1;
    let spawnAcc = 0;
    let nextCollect = 0;
    let want = 60; // flakes in the air
    let spawnRate = 4; // new flakes per second

    /* --- size -------------------------------------------------------- */
    function resize() {
      const box = canvas.getBoundingClientRect();
      W = Math.max(1, box.width);
      H = Math.max(1, box.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      want = clamp(Math.round(W / 7), 40, 190);
      spawnRate = want / (H / 53);
    }

    /* --- piles ------------------------------------------------------- */
    function makeState(el, kind) {
      return {
        el,
        kind,
        n: 0,
        cols: new Float32Array(0), // snow height per column
        lim: new Float32Array(0), // most snow a column may hold
        base: new Float32Array(0), // where the snow sits, relative to the element top
        noise: new Float32Array(0),
        segs: [],
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        limSum: 1,
        sum: 0,
        cover: 0,
        hasGeom: false,
        onScreen: false,
        ok: false,
        alpha: 0,
        nextCheck: 0,
        cool: 0,
        shedAt: SNOW.shedAt[0] + Math.random() * (SNOW.shedAt[1] - SNOW.shedAt[0]),
        vacc: 0,
        layoutKey: "",
      };
    }

    function glyphMetrics(cs, word) {
      if (!measureCtx) return null;
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const key = `${font}|${word}`;
      let entry = metricsCache.get(key);
      if (!entry) {
        measureCtx.font = font;
        const m = measureCtx.measureText(word);
        entry = {
          fontAscent: m.fontBoundingBoxAscent,
          glyphAscent: m.actualBoundingBoxAscent,
        };
        if (metricsCache.size > 500) metricsCache.clear();
        metricsCache.set(key, entry);
      }
      return entry;
    }

    // Every word on the first line of a heading becomes its own mound of snow
    function wordSegments(el, cs, rect) {
      const fontSize = parseFloat(cs.fontSize) || 16;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      const words = [];
      let firstTop = Infinity;
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const re = /\S+/g;
        let match;
        while ((match = re.exec(node.nodeValue))) {
          if (!WORD_CHAR.test(match[0])) continue;
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const box = range.getClientRects()[0];
          if (!box || box.width < 6) continue;
          words.push({ box, text: match[0] });
          if (box.top < firstTop) firstTop = box.top;
        }
      }
      const segs = [];
      const maxHeight = clamp(fontSize * 0.3, 5, 18);
      words.forEach(({ box, text }) => {
        if (box.top > firstTop + fontSize * 0.5) return; // lower lines are covered by the line above
        const m = glyphMetrics(cs, text);
        let glyphTop = box.top + fontSize * 0.3;
        if (m && Number.isFinite(m.fontAscent) && Number.isFinite(m.glyphAscent)) {
          glyphTop = box.top + m.fontAscent - m.glyphAscent;
        }
        segs.push({
          x0: box.left - rect.left + 1,
          x1: box.right - rect.left - 1,
          base: glyphTop - rect.top,
          max: maxHeight,
        });
      });
      return segs;
    }

    function layout(st, rect) {
      const cs = getComputedStyle(st.el);
      let segs = [];
      if (st.kind === "box") {
        const radius = parseFloat(cs.borderTopLeftRadius) || 0;
        const inset = Math.min(radius * 0.7, rect.width / 4);
        if (rect.width - inset * 2 > 12) {
          segs.push({ x0: inset, x1: rect.width - inset, base: 0.5, max: clamp(rect.height * 0.24, 5, 14) });
        }
      } else {
        segs = wordSegments(st.el, cs, rect);
      }
      st.segs = segs;

      const n = Math.max(1, Math.ceil(rect.width / SNOW.cell));
      if (n !== st.n) {
        const old = st.cols;
        const cols = new Float32Array(n);
        if (old.length) {
          for (let i = 0; i < n; i += 1) cols[i] = old[Math.min(old.length - 1, Math.floor((i * old.length) / n))];
        }
        st.cols = cols;
        st.lim = new Float32Array(n);
        st.base = new Float32Array(n);
        st.noise = Float32Array.from({ length: n }, () => (Math.random() - 0.5) * 0.7);
        st.n = n;
      }
      const { lim, base, cols } = st;
      lim.fill(0);
      segs.forEach((s) => {
        const i0 = Math.max(0, Math.floor(s.x0 / SNOW.cell));
        const i1 = Math.min(n - 1, Math.ceil(s.x1 / SNOW.cell) - 1);
        for (let i = i0; i <= i1; i += 1) {
          const u = clamp(((i + 0.5) * SNOW.cell - s.x0) / (s.x1 - s.x0), 0, 1);
          lim[i] = s.max * Math.sqrt(Math.sin(Math.PI * u));
          base[i] = s.base;
        }
      });
      let limSum = 0;
      for (let i = 0; i < n; i += 1) {
        if (cols[i] > lim[i]) cols[i] = lim[i];
        limSum += lim[i];
      }
      st.limSum = Math.max(limSum, 1);
    }

    // Is the element really on screen, visible, and not covered by something else?
    function isVisible(st, rect) {
      let opacity = 1;
      for (let node = st.el; node && node !== document.documentElement; node = node.parentElement) {
        const cs = getComputedStyle(node);
        if (node === st.el && cs.visibility === "hidden") return false;
        opacity *= parseFloat(cs.opacity);
        if (!(opacity >= 0.6)) return false;
      }
      if (!st.segs.length) return false;
      let seg = st.segs[0];
      st.segs.forEach((s) => {
        if (s.x1 - s.x0 > seg.x1 - seg.x0) seg = s;
      });
      const x = rect.left + (seg.x0 + seg.x1) / 2;
      const y = rect.top + clamp(seg.base + 3, 1, Math.max(1, rect.height - 1));
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      const hit = document.elementFromPoint(x, y);
      return !!hit && (hit === st.el || st.el.contains(hit));
    }

    function refresh(st, now) {
      st.nextCheck = now + 220 + Math.random() * 120;
      const rect = st.el.getBoundingClientRect();
      st.hasGeom = rect.width > 8 && rect.height > 4;
      if (!st.hasGeom) {
        st.ok = false;
        st.onScreen = false;
        return;
      }
      st.left = rect.left;
      st.top = rect.top;
      st.width = rect.width;
      st.height = rect.height;
      if (st.kind === "text" || `${Math.round(rect.width)}x${Math.round(rect.height)}` !== st.layoutKey) {
        layout(st, rect);
        st.layoutKey = `${Math.round(rect.width)}x${Math.round(rect.height)}`;
      }
      st.onScreen = rect.bottom > -40 && rect.top < H + 40 && rect.right > 0 && rect.left < W;
      st.ok = st.onScreen && isVisible(st, rect);

      let sum = 0;
      for (let i = 0; i < st.n; i += 1) sum += st.cols[i];
      st.sum = sum;
      st.cover = sum / st.limSum;
      if (active && st.cover > st.shedAt && now > st.cool && Math.random() < 0.6) shed(st, now);
    }

    function deposit(st, i, amount) {
      const { cols, lim, n } = st;
      for (let k = -3; k <= 3; k += 1) {
        const j = i + k;
        if (j >= 0 && j < n) cols[j] += amount * SNOW_KERNEL[k + 3];
      }
      const from = Math.max(0, i - 9);
      const to = Math.min(n - 1, i + 9);
      for (let pass = 0; pass < 3; pass += 1) {
        // a pile never grows past its limit; the surplus slides to the sides
        for (let j = from; j <= to; j += 1) {
          const extra = cols[j] - lim[j];
          if (extra <= 0) continue;
          cols[j] = lim[j];
          if (j > 0 && lim[j - 1] > cols[j - 1]) cols[j - 1] += Math.min(lim[j - 1] - cols[j - 1], extra * 0.5);
          if (j < n - 1 && lim[j + 1] > cols[j + 1]) cols[j + 1] += Math.min(lim[j + 1] - cols[j + 1], extra * 0.5);
        }
        // snow keeps a natural slope instead of forming needles
        for (let j = from; j < to; j += 1) {
          const step = cols[j] - cols[j + 1];
          if (step > SNOW.slope) {
            const move = (step - SNOW.slope) / 2;
            cols[j] -= move;
            cols[j + 1] += move;
          } else if (step < -SNOW.slope) {
            const move = (-step - SNOW.slope) / 2;
            cols[j] += move;
            cols[j + 1] -= move;
          }
        }
      }
    }

    // Part of a full pile breaks off and falls
    function shed(st, now) {
      st.cool = now + 2500 + Math.random() * 4500;
      const valid = [];
      for (let i = 0; i < st.n; i += 1) if (st.lim[i] > 0.3 && st.cols[i] > 0.5) valid.push(i);
      if (valid.length < 4) return;
      const centre = valid[Math.floor(Math.random() * valid.length)];
      const half = Math.max(4, Math.round((st.n * (0.14 + Math.random() * 0.2)) / 2));
      const show = st.ok && lumps.length < 360;
      for (let i = Math.max(0, centre - half); i <= Math.min(st.n - 1, centre + half); i += 1) {
        const weight = 0.5 * (1 + Math.cos((Math.PI * (i - centre)) / half));
        if (weight < 0.12 || st.cols[i] < 0.4) continue;
        if (show && Math.random() < 0.75) {
          const big = Math.random() < 0.28;
          lumps.push({
            x: st.left + (i + 0.5) * SNOW.cell + (Math.random() - 0.5) * 2,
            y: st.top + st.base[i] - st.cols[i] * (0.3 + Math.random() * 0.7),
            vx: (Math.random() - 0.5) * 26 + ((i - centre) / half) * 14,
            vy: Math.random() * 24,
            r: big ? 1.9 + Math.random() * 1.6 : 0.9 + Math.random() * 1.1,
            life: 1 + Math.random() * 0.7,
            age: 0,
          });
        }
        st.cols[i] *= 1 - 0.92 * weight;
      }
      stats.sheds += 1;
      canvas.dataset.sheds = String(stats.sheds);
    }

    function collect(now) {
      nextCollect = now + 1400;
      const seen = new Set();
      SNOW.targets.forEach((spec) => {
        document.querySelectorAll(spec.selector).forEach((el) => {
          if (seen.has(el)) return;
          seen.add(el);
          if (!states.has(el) && states.size < SNOW.maxStates) states.set(el, makeState(el, spec.kind));
        });
      });
      states.forEach((st, el) => {
        if (!seen.has(el) || !el.isConnected) states.delete(el);
      });
      let piles = 0;
      states.forEach((st) => {
        if (st.sum > 1) piles += 1;
      });
      canvas.dataset.flakes = String(flakes.length);
      canvas.dataset.piles = String(piles);
    }

    /* --- flakes ------------------------------------------------------ */
    function makeFlake(y) {
      const r = 0.9 + Math.pow(Math.random(), 1.6) * 2.4;
      return {
        x: Math.random() * (W + 40) - 20,
        y,
        py: y,
        r,
        vy: 22 + r * 13 + Math.random() * 14,
        ph: Math.random() * 6.283,
        fq: 0.6 + Math.random() * 1.2,
        sw: 6 + Math.random() * 14,
      };
    }

    function fillSky(share) {
      const count = Math.round(want * share);
      for (let i = 0; i < count; i += 1) flakes.push(makeFlake(Math.random() * H));
    }

    // Returns true when the flake stayed on a surface
    function settle(f, targets) {
      for (let k = 0; k < targets.length; k += 1) {
        const st = targets[k];
        if (f.x < st.left || f.x >= st.left + st.width) continue;
        if (f.y < st.top - 2 || f.py > st.top + st.height) continue;
        const i = Math.floor((f.x - st.left) / SNOW.cell);
        if (i < 0 || i >= st.n || st.lim[i] < 0.3) continue;
        const surface = st.top + st.base[i] - st.cols[i];
        if (f.py <= surface && f.y >= surface && Math.random() < SNOW.landChance) {
          deposit(st, i, f.r * 1.1 * SNOW.accumulate);
          return true;
        }
      }
      return false;
    }

    /* --- one step ---------------------------------------------------- */
    function update(dt, now) {
      if (now >= nextCollect) collect(now);

      // flakes
      if (active) {
        flakeAlpha = 1;
        spawnAcc += spawnRate * dt;
        while (spawnAcc >= 1) {
          spawnAcc -= 1;
          if (flakes.length < want) flakes.push(makeFlake(-4 - Math.random() * 10));
        }
      } else {
        flakeAlpha = Math.max(0, flakeAlpha - dt * 1.4);
        if (flakeAlpha === 0) flakes.length = 0;
      }

      const targets = [];
      states.forEach((st) => {
        if (now >= st.nextCheck) refresh(st, now);
        if (!st.n) return;
        if (st.hasGeom) {
          if (st.ok) {
            const rect = st.el.getBoundingClientRect();
            st.left = rect.left;
            st.top = rect.top;
          }
          st.alpha += ((st.ok ? 1 : 0) - st.alpha) * Math.min(1, dt * 6);
        }

        if (!active) {
          // switched off: every pile melts away, seen or not
          let sum = 0;
          for (let i = 0; i < st.n; i += 1) {
            st.cols[i] *= Math.exp(-dt * 2.2);
            if (st.cols[i] < 0.02) st.cols[i] = 0;
            sum += st.cols[i];
          }
          st.sum = sum;
        } else if (!st.hasGeom) {
          // hidden (closed menu, filtered-out group): nothing to do
        } else if (st.ok) {
          if (st.alpha > 0.4) targets.push(st);
        } else if (st.segs.length) {
          // off screen: snow keeps landing at the same rate, so it is already there when you scroll
          let width = 0;
          st.segs.forEach((s) => {
            width += s.x1 - s.x0;
          });
          st.vacc += (spawnRate / W) * width * SNOW.landChance * dt;
          while (st.vacc >= 1) {
            st.vacc -= 1;
            const seg = st.segs[Math.floor(Math.random() * st.segs.length)];
            const i = clamp(Math.floor((seg.x0 + Math.random() * (seg.x1 - seg.x0)) / SNOW.cell), 0, st.n - 1);
            deposit(st, i, (0.5 + Math.random()) * 5.6);
          }
        }
      });

      const wind = Math.sin(clock * 0.17) * 9 + 4;
      for (let k = flakes.length - 1; k >= 0; k -= 1) {
        const f = flakes[k];
        f.py = f.y;
        f.x += (wind * (0.5 + f.r / 3) + Math.sin(f.ph + clock * f.fq) * f.sw) * dt;
        f.y += f.vy * dt;
        if (f.x > W + 12) f.x = -12;
        else if (f.x < -12) f.x = W + 12;
        if (f.y > H + 10 || (targets.length && settle(f, targets))) {
          flakes[k] = flakes[flakes.length - 1];
          flakes.pop();
        }
      }

      // falling lumps of snow
      for (let k = lumps.length - 1; k >= 0; k -= 1) {
        const p = lumps[k];
        p.age += dt;
        p.vy += SNOW.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.age >= p.life || p.y > H + 20) {
          lumps[k] = lumps[lumps.length - 1];
          lumps.pop();
        }
      }
    }

    /* --- drawing ----------------------------------------------------- */
    function drawPile(st, dark) {
      const { cols, lim, base, noise, n } = st;
      const cell = SNOW.cell;
      ctx.globalAlpha = st.alpha;
      ctx.beginPath();
      let edge = null;
      if (!dark) edge = new Path2D();
      let i = 0;
      while (i < n) {
        if (lim[i] <= 0.05) {
          i += 1;
          continue;
        }
        let j = i;
        let tallest = 0;
        let lowest = base[i];
        while (j < n && lim[j] > 0.05) {
          tallest = Math.max(tallest, cols[j]);
          lowest = Math.max(lowest, base[j]);
          j += 1;
        }
        if (tallest >= 0.35) {
          const bottom = st.top + lowest + 1.6;
          ctx.moveTo(st.left + i * cell, bottom);
          let pen = false;
          for (let k = i; k < j; k += 1) {
            const h = cols[k] > 0.05 ? Math.max(0, cols[k] + noise[k] * Math.min(1, cols[k] / 2.5)) : 0;
            const x = st.left + (k + 0.5) * cell;
            const y = st.top + base[k] - h;
            ctx.lineTo(x, y);
            if (edge) {
              if (h > 0.3) {
                if (pen) edge.lineTo(x, y);
                else edge.moveTo(x, y);
                pen = true;
              } else {
                pen = false;
              }
            }
          }
          ctx.lineTo(st.left + j * cell, bottom);
          ctx.closePath();
        }
        i = j;
      }
      ctx.fillStyle = dark ? "#eef4ff" : "#e9f0fb";
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = "rgba(78, 108, 158, 0.8)";
        ctx.lineWidth = 1.2;
        ctx.lineJoin = "round";
        ctx.stroke(edge);
      }
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const dark = root.dataset.theme === "dark";

      states.forEach((st) => {
        if (st.alpha > 0.02 && st.hasGeom && st.sum > 0.3) drawPile(st, dark);
      });

      if (lumps.length) {
        ctx.fillStyle = dark ? "#eef4ff" : "#e9f0fb";
        lumps.forEach((p) => {
          ctx.globalAlpha = clamp((p.life - p.age) / (p.life * 0.45), 0, 1);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.2832);
          ctx.fill();
          if (!dark) {
            ctx.strokeStyle = "rgba(84, 114, 162, 0.55)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      }

      if (flakes.length && flakeAlpha > 0) {
        ctx.fillStyle = dark ? "#ffffff" : "#eef3fc";
        ctx.strokeStyle = "rgba(78, 108, 158, 0.6)";
        ctx.lineWidth = 0.9;
        [false, true].forEach((near) => {
          ctx.globalAlpha = (near ? 0.95 : 0.7) * flakeAlpha;
          ctx.beginPath();
          flakes.forEach((f) => {
            if (f.r > 1.9 !== near) return;
            ctx.moveTo(f.x + f.r, f.y);
            ctx.arc(f.x, f.y, f.r, 0, 6.2832);
          });
          ctx.fill();
          if (!dark) ctx.stroke();
        });
      }
      ctx.globalAlpha = 1;
    }

    /* --- loop -------------------------------------------------------- */
    function anythingLeft() {
      if (active || flakes.length || lumps.length) return true;
      let left = false;
      states.forEach((st) => {
        if (st.sum > 0.05) left = true;
      });
      return left;
    }

    function tick(ts) {
      frame = 0;
      const dt = last ? Math.min((ts - last) / 1000, 0.05) : 0.016;
      last = ts;
      clock += dt;
      update(dt, ts);
      draw();
      if (anythingLeft()) {
        frame = window.requestAnimationFrame(tick);
      } else {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        last = 0;
      }
    }

    function start() {
      if (frame || document.hidden) return;
      last = 0;
      frame = window.requestAnimationFrame(tick);
    }

    function setActive(on) {
      if (on === active) return;
      active = on;
      if (on) {
        flakeAlpha = 1;
        if (!flakes.length) fillSky(0.55);
        states.forEach((st) => {
          st.nextCheck = 0;
        });
      }
      start();
    }

    resize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        resize();
        states.forEach((st) => {
          st.nextCheck = 0;
        });
      }).observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (anythingLeft()) {
        start();
      }
    });

    return { setActive };
  }

  function initSnow() {
    const toggle = $("[data-snow-toggle]");
    const canvas = document.createElement("canvas");
    canvas.className = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      zIndex: "150",
      pointerEvents: "none",
    });
    document.body.append(canvas);

    const snow = createSnow(canvas);
    if (!snow) {
      canvas.remove();
      if (toggle) toggle.hidden = true;
      return;
    }

    // Snow is on by default; people who asked their system for less motion get it off until they turn it on
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stored = readStorage(CONFIG.storage.snow);
    let on = stored ? stored === "on" : !reduced.matches;

    function apply(next, save) {
      on = next;
      if (toggle) toggle.setAttribute("aria-pressed", String(on));
      snow.setActive(on);
      if (save) writeStorage(CONFIG.storage.snow, on ? "on" : "off");
    }

    if (toggle) toggle.addEventListener("click", () => apply(!on, true));
    apply(on, false);
  }

  /* New Year countdown -------------------------------------------------- */
  // "form1|form2|form3": Russian uses all three, English two, Uzbek one.
  function pickForm(forms, count) {
    const list = forms.split("|");
    if (list.length === 1) return list[0];
    if (list.length === 2) return count === 1 ? list[0] : list[1];
    const last = count % 10;
    const lastTwo = count % 100;
    if (last === 1 && lastTwo !== 11) return list[0];
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return list[1];
    return list[2];
  }

  function initNewYear() {
    const section = $("[data-newyear]");
    if (!section) return;
    const clock = $("[data-newyear-clock]", section);
    const title = $("[data-newyear-title]", section);
    const text = $("[data-newyear-text]", section);
    if (!clock || !title || !text) return;

    const UNITS = ["days", "hours", "minutes", "seconds"];
    const values = {};
    const labels = {};
    UNITS.forEach((unit) => {
      values[unit] = $(`[data-unit="${unit}"]`, section);
      labels[unit] = $(`[data-unit-label="${unit}"]`, section);
    });

    let timer = 0;
    let shown = {};

    function put(key, element, value) {
      if (shown[key] === value) return;
      shown[key] = value;
      element.textContent = value;
    }

    function render() {
      const now = new Date();
      const year = now.getFullYear();
      if (now.getMonth() === 0 && now.getDate() === 1) {
        // It is already New Year's Day: greet instead of counting
        clock.hidden = true;
        section.classList.add("is-done");
        put("title", title, t("newyear.done.title"));
        put("text", text, t("newyear.done.text"));
        return;
      }
      clock.hidden = false;
      section.classList.remove("is-done");
      const total = Math.max(0, Math.floor((new Date(year + 1, 0, 1) - now) / 1000));
      const parts = {
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
      };
      UNITS.forEach((unit) => {
        const count = parts[unit];
        put(`v-${unit}`, values[unit], String(count).padStart(2, "0"));
        put(`l-${unit}`, labels[unit], pickForm(t(`count.${unit}`), count));
      });
      put("title", title, t("newyear.title", { year: year + 1 }));
      put("text", text, t("newyear.text"));
    }

    function tick() {
      render();
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    }

    languageListeners.push(() => {
      shown = {};
      render();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) render();
    });
    window.clearTimeout(timer);
    tick();
  }

  /* Reveal on scroll */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );
    items.forEach((item) => observer.observe(item));
  }

  function updateYear() {
    $$("[data-year]").forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  /* 7. Start-up ---------------------------------------------------------- */
  // Theme and the "js" flag are set immediately (script is in <head>) so the
  // page never flashes the wrong theme.
  root.classList.add("js");
  applyTheme(resolveInitialTheme());

  function init() {
    state.page = document.body.dataset.page || "index";
    state.lang = resolveInitialLang();

    initThemeToggle();
    initLanguageSwitch();
    initMenu();
    initFilter();
    initClickStars();
    initStarScene();
    initSnow();
    initNewYear();
    applyLanguage(state.lang);
    updateYear();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();