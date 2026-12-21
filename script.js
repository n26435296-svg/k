/* ==========================================================================
   N.stars — script.js
   Shared by every page. Plain JavaScript, no libraries, no globals.

   Sections:
   1. Config            — Telegram username, storage keys
   2. Catalog data      — prices (edit here), optional product images
   3. Translations      — uz / en / ru
   4. Helpers           — formatting, Telegram links, product text
   5. Rendering         — product cards and SVG glyphs
   6. Features          — theme, language, menu, filter, form, reveal
   7. Start-up
   ========================================================================== */

(() => {
  "use strict";

  /* 1. Config ------------------------------------------------------------ */
  const CONFIG = {
    // CHANGE THIS: your Telegram username without "@". All order links use it.
    telegramUsername: "Nazarbek1777",
    instagramUrl: "https://instagram.com/nstars.uz",
    storage: { theme: "nstars-theme", lang: "nstars-lang" },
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
    [3, Telegram Premium sotuvi vaqtincha to'xtatilgan — tez orada qaytadi, 159690],
    [6, Telegram Premium sotuvi vaqtincha to'xtatilgan — tez orada qaytadi, 214690],
    [12, Telegram Premium sotuvi vaqtincha to'xtatilgan — tez orada qaytadi, 393390],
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
      "nav.faq": "FAQ",
      "cta.order": "Buyurtma berish",
      "theme.toggle": "To'q rejim",
      "lang.label": "Tilni tanlash",
      "brand.label": "N.stars — bosh sahifa",
      "help.label": "Yordam",
      "help.message": "Assalomu alaykum! N.stars saytida yordam kerak.",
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
      "nav.faq": "FAQ",
      "cta.order": "Order now",
      "theme.toggle": "Dark mode",
      "lang.label": "Choose language",
      "brand.label": "N.stars — home",
      "help.label": "Help",
      "help.message": "Hello! I need help on the N.stars site.",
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
      "nav.faq": "FAQ",
      "cta.order": "Заказать",
      "theme.toggle": "Тёмная тема",
      "lang.label": "Выбор языка",
      "brand.label": "N.stars — главная",
      "help.label": "Помощь",
      "help.message": "Здравствуйте! Мне нужна помощь на сайте N.stars.",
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
    return productGlyph(product);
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
        <div class="product-card__media">${renderMedia(product, name)}</div>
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