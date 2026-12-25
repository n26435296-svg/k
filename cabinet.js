/* N.stars — shaxsiy kabinet (Supabase REST API, kutubxonasiz).
   Balans va narxlar serverda tekshiriladi; bu fayl faqat ko'rsatadi va so'rov yuboradi. */
(() => {
  "use strict";

  const CFG = window.NSTARS_CONFIG || {};
  const API = String(CFG.supabaseUrl || "").trim().replace(/\/+$/, "");
  const KEY = String(CFG.supabaseAnonKey || "").trim();
  const READY = /^https?:\/\//.test(API) && KEY.length > 0;
  const ADMIN_TG = "Nazarbek1777"; // to'ldirish va buyurtma xabarlari shu akkauntga
  const INVITE_TG = "https://t.me/nazarbek_tg"; // do'stlar uchun aloqa havolasi
  const SESSION = "nstars-session";
  const REF = "nstars-ref";

  const T = {
    uz: {
      off: "Kabinet hali ishga tushirilmagan. Tez orada ochiladi.",
      login: "Kirish", register: "Ro'yxatdan o'tish", logout: "Chiqish", email: "Email", password: "Parol (kamida 6 belgi)",
      code: "Taklif kodi (bo'lsa)", confirmMail: "Pochtangizga tasdiqlash xati yuborildi. Tasdiqlab, keyin kiring.",
      loading: "Yuklanmoqda…", retry: "Qayta urinish", refresh: "Yangilash",
      balance: "Balans", topup: "Balans to'ldirish", amount: "Summa (so'm), kamida 5 000", send: "So'rov yuborish",
      topupMade: "So'rov №{id} yaratildi. Endi Telegramga xabar yuboring. Pul tushgani tasdiqlangach balansga qo'shiladi.",
      openTg: "Telegramga yuborish", topupMsg: "Assalomu alaykum! Balansimni to'ldirmoqchiman.\nSo'rov №{id}\nSumma: {sum}\nAkkaunt: {email}",
      earn: "Pul ishlash", invite: "Do'st taklif qilib pul ishlang",
      inviteText: "Do'stingiz kodingiz bilan ro'yxatdan o'tib, birinchi marta balansini to'ldirsa, sizga 150 so'm qo'shiladi.",
      yourCode: "Sizning kodingiz", copy: "Nusxalash", copied: "Nusxalandi", share: "Do'stga yuborish",
      shareMsg: "N.stars'ga qo'shil! Taklif kodim: {code}\nAloqa: {tg}",
      haveCode: "Sizni do'stingiz taklif qilganmi? Kodini kiriting", apply: "Tasdiqlash", codeOk: "Kod qabul qilindi.",
      friends: "Taklif qilgan do'stlarim", noFriends: "Hali hech kim yo'q.", paid: "150 so'm qo'shildi", waiting: "to'ldirishini kutmoqda",
      active: "Joriy buyurtmalar", history: "Buyurtmalar tarixi", money: "Balans tarixi", empty: "Hozircha bo'sh.",
      pending: "Kutilmoqda", done: "Bajarildi", cancelled: "Bekor qilindi", approved: "Tasdiqlandi", rejected: "Rad etildi",
      byBalance: "balansdan", byTg: "Telegram orqali", k_topup: "Balans to'ldirildi", k_order: "Buyurtma", k_refund: "Qaytarildi", k_referral: "Do'st bonusi", request: "To'ldirish so'rovi",
      admin: "Admin paneli", adminTopups: "Tasdiqlash kutayotgan to'ldirishlar", adminOrders: "Kutilayotgan buyurtmalar",
      approve: "Tasdiqlash", reject: "Rad etish", complete: "Bajarildi", cancel: "Bekor qilish", sure: "Ishonchingiz komilmi?",
      buy: "Buyurtma", userLabel: "Telegram username", userBad: "Username noto'g'ri. Telegram username'ni yozing (masalan: @ali_2000), nik emas.", idLabel: "Standoff 2 ID (faqat raqam)", idBad: "Standoff 2 ID'ni yozing: faqat raqamlar (kamida 5 ta), nik emas.", pay: "Balansdan to'lash", viaTg: "Telegram orqali to'lash", close: "Yopish",
      low: "Balans yetarli emas.", ordered: "Buyurtma №{id} qabul qilindi. Endi Telegramga xabar yuboring.",
      orderMsg: "Assalomu alaykum! Buyurtma №{id}\nMahsulot: {name}\nNarxi: {price}\nKimga: {to}\nTo'lov: {how}\nAkkaunt: {email}",
      howPaid: "balansdan to'landi", howTg: "hali to'lanmagan",
      e_not_enough: "Balans yetarli emas.", e_bad_amount: "Summa 5 000 dan 10 000 000 so'mgacha bo'lishi kerak.",
      e_too_many_pending: "Kutilayotgan so'rovlar juda ko'p. Avval ular tasdiqlansin.", e_bad_code: "Bunday kod yo'q.", e_own_code: "Bu kodni ishlatib bo'lmaydi.",
      e_already_invited: "Taklif kodi allaqachon kiritilgan.", e_too_late: "Kod faqat birinchi to'ldirishgacha kiritiladi.", e_already_decided: "Bu so'rov allaqachon ko'rib chiqilgan.",
      e_login: "Email yoki parol noto'g'ri.", e_exists: "Bu email allaqachon ro'yxatdan o'tgan.", e_net: "Ulanib bo'lmadi. Internetni tekshirib, qayta urining.", e_other: "Xatolik yuz berdi. Qayta urining.",
    },
    en: {
      off: "The account area is not switched on yet. Coming soon.",
      login: "Sign in", register: "Create account", logout: "Sign out", email: "Email", password: "Password (6+ characters)",
      code: "Invite code (optional)", confirmMail: "We sent a confirmation email. Confirm it, then sign in.",
      loading: "Loading…", retry: "Try again", refresh: "Refresh",
      balance: "Balance", topup: "Top up balance", amount: "Amount (so'm), at least 5 000", send: "Send request",
      topupMade: "Request #{id} created. Now send the message in Telegram. The money is added once payment is confirmed.",
      openTg: "Send in Telegram", topupMsg: "Hello! I want to top up my balance.\nRequest #{id}\nAmount: {sum}\nAccount: {email}",
      earn: "Earn money", invite: "Invite friends and earn",
      inviteText: "When a friend signs up with your code and tops up for the first time, you get 150 so'm.",
      yourCode: "Your code", copy: "Copy", copied: "Copied", share: "Send to a friend",
      shareMsg: "Join N.stars! My invite code: {code}\nContact: {tg}",
      haveCode: "Did a friend invite you? Enter their code", apply: "Confirm", codeOk: "Code accepted.",
      friends: "Friends I invited", noFriends: "Nobody yet.", paid: "150 so'm added", waiting: "waiting for their top-up",
      active: "Current orders", history: "Order history", money: "Balance history", empty: "Nothing here yet.",
      pending: "Pending", done: "Done", cancelled: "Cancelled", approved: "Approved", rejected: "Rejected",
      byBalance: "from balance", byTg: "via Telegram", k_topup: "Top-up", k_order: "Order", k_refund: "Refund", k_referral: "Friend bonus", request: "Top-up request",
      admin: "Admin panel", adminTopups: "Top-ups awaiting approval", adminOrders: "Pending orders",
      approve: "Approve", reject: "Reject", complete: "Done", cancel: "Cancel order", sure: "Are you sure?",
      buy: "Order", userLabel: "Telegram username", userBad: "Invalid username. Enter your Telegram username (e.g. @ali_2000), not your nickname.", idLabel: "Standoff 2 ID (digits only)", idBad: "Enter your Standoff 2 ID: digits only (at least 5), not your nickname.", pay: "Pay from balance", viaTg: "Pay via Telegram", close: "Close",
      low: "Not enough balance.", ordered: "Order #{id} received. Now send the message in Telegram.",
      orderMsg: "Hello! Order #{id}\nProduct: {name}\nPrice: {price}\nFor: {to}\nPayment: {how}\nAccount: {email}",
      howPaid: "paid from balance", howTg: "not paid yet",
      e_not_enough: "Not enough balance.", e_bad_amount: "The amount must be between 5 000 and 10 000 000 so'm.",
      e_too_many_pending: "Too many pending requests. Wait until they are processed.", e_bad_code: "No such code.", e_own_code: "You can't use this code.",
      e_already_invited: "An invite code is already set.", e_too_late: "A code can only be added before your first top-up.", e_already_decided: "This request was already processed.",
      e_login: "Wrong email or password.", e_exists: "This email is already registered.", e_net: "Could not connect. Check your internet and try again.", e_other: "Something went wrong. Try again.",
    },
    ru: {
      off: "Личный кабинет ещё не запущен. Скоро откроется.",
      login: "Войти", register: "Регистрация", logout: "Выйти", email: "Email", password: "Пароль (от 6 символов)",
      code: "Код приглашения (если есть)", confirmMail: "Мы отправили письмо для подтверждения. Подтвердите и войдите.",
      loading: "Загрузка…", retry: "Повторить", refresh: "Обновить",
      balance: "Баланс", topup: "Пополнить баланс", amount: "Сумма (сум), от 5 000", send: "Отправить заявку",
      topupMade: "Заявка №{id} создана. Теперь отправьте сообщение в Telegram. Деньги зачислятся после подтверждения оплаты.",
      openTg: "Отправить в Telegram", topupMsg: "Здравствуйте! Хочу пополнить баланс.\nЗаявка №{id}\nСумма: {sum}\nАккаунт: {email}",
      earn: "Заработать", invite: "Приглашайте друзей и зарабатывайте",
      inviteText: "Когда друг зарегистрируется с вашим кодом и впервые пополнит баланс, вы получите 150 сум.",
      yourCode: "Ваш код", copy: "Копировать", copied: "Скопировано", share: "Отправить другу",
      shareMsg: "Присоединяйся к N.stars! Мой код: {code}\nСвязь: {tg}",
      haveCode: "Вас пригласил друг? Введите его код", apply: "Подтвердить", codeOk: "Код принят.",
      friends: "Приглашённые друзья", noFriends: "Пока никого.", paid: "начислено 150 сум", waiting: "ждём пополнения",
      active: "Текущие заказы", history: "История заказов", money: "История баланса", empty: "Пока пусто.",
      pending: "Ожидает", done: "Выполнен", cancelled: "Отменён", approved: "Подтверждено", rejected: "Отклонено",
      byBalance: "с баланса", byTg: "через Telegram", k_topup: "Пополнение", k_order: "Заказ", k_refund: "Возврат", k_referral: "Бонус за друга", request: "Заявка на пополнение",
      admin: "Панель администратора", adminTopups: "Пополнения на подтверждение", adminOrders: "Ожидающие заказы",
      approve: "Подтвердить", reject: "Отклонить", complete: "Выполнен", cancel: "Отменить", sure: "Вы уверены?",
      buy: "Заказ", userLabel: "Telegram username", userBad: "Неверный username. Введите Telegram username (например: @ali_2000), а не ник.", idLabel: "Standoff 2 ID (только цифры)", idBad: "Введите Standoff 2 ID: только цифры (минимум 5), а не ник.", pay: "Оплатить с баланса", viaTg: "Оплатить через Telegram", close: "Закрыть",
      low: "Недостаточно средств.", ordered: "Заказ №{id} принят. Теперь отправьте сообщение в Telegram.",
      orderMsg: "Здравствуйте! Заказ №{id}\nТовар: {name}\nЦена: {price}\nКому: {to}\nОплата: {how}\nАккаунт: {email}",
      howPaid: "оплачено с баланса", howTg: "ещё не оплачено",
      e_not_enough: "Недостаточно средств.", e_bad_amount: "Сумма должна быть от 5 000 до 10 000 000 сум.",
      e_too_many_pending: "Слишком много ожидающих заявок. Дождитесь их обработки.", e_bad_code: "Такого кода нет.", e_own_code: "Этот код использовать нельзя.",
      e_already_invited: "Код уже введён.", e_too_late: "Код можно ввести только до первого пополнения.", e_already_decided: "Заявка уже обработана.",
      e_login: "Неверный email или пароль.", e_exists: "Этот email уже зарегистрирован.", e_net: "Нет соединения. Проверьте интернет и повторите.", e_other: "Произошла ошибка. Повторите.",
    },
  };

  const lang = () => (T[document.documentElement.lang] ? document.documentElement.lang : "uz");
  const t = (key, params = {}) => (T[lang()][key] || T.uz[key] || key).replace(/\{(\w+)\}/g, (m, n) => (n in params ? params[n] : m));
  const money = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")}\u00A0${{ uz: "so'm", en: "so'm", ru: "сум" }[lang()]}`;
  const date = (s) => {
    const d = new Date(s);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  const tgUrl = (text) => `https://t.me/${ADMIN_TG}?text=${encodeURIComponent(text)}`;

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) { /* ignore */ } },
  };

  // Elements are built with textContent only, so user data can never become HTML
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else if (k === "class") node.className = v;
      else node.setAttribute(k, v === true ? "" : v);
    });
    children.flat().forEach((c) => {
      if (c !== null && c !== undefined && c !== false) node.append(c);
    });
    return node;
  }

  /* API ------------------------------------------------------------------ */
  let session = null;
  try { session = JSON.parse(store.get(SESSION)); } catch (e) { session = null; }

  function saveSession(data) {
    session = data && data.access_token
      ? { access_token: data.access_token, refresh_token: data.refresh_token, expires: Date.now() + (data.expires_in || 3600) * 1000, id: data.user.id, email: data.user.email }
      : null;
    store.set(SESSION, session ? JSON.stringify(session) : null);
  }

  async function http(path, { method = "GET", body, token } = {}) {
    let res;
    try {
      res = await fetch(API + path, {
        method,
        // publishable keys are not JWTs: only a signed-in user's token goes into Authorization
        headers: { apikey: KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      throw Object.assign(new Error("net"), { code: "net" });
    }
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
    if (!res.ok) {
      const code = (data && (data.error_code || data.message || data.msg || data.error_description)) || "other";
      throw Object.assign(new Error(code), { code: String(code), status: res.status });
    }
    return data;
  }

  let refreshing = null;
  async function authed(path, options = {}) {
    if (!session) throw Object.assign(new Error("signed_out"), { code: "signed_out" });
    if (Date.now() > session.expires - 30000) {
      refreshing = refreshing || http("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: session.refresh_token } })
        .then(saveSession)
        .catch((e) => { if (e.status === 400 || e.status === 401 || e.status === 403) saveSession(null); throw e; })
        .finally(() => { refreshing = null; });
      await refreshing;
    }
    return http(path, { ...options, token: session.access_token });
  }
  const rpc = (name, body) => authed(`/rest/v1/rpc/${name}`, { method: "POST", body: body || {} });

  function errorText(error) {
    const c = error.code || "";
    if (T.uz[`e_${c}`]) return t(`e_${c}`);
    if (/invalid_credentials|Invalid login/i.test(c)) return t("e_login");
    if (/user_already_exists|already registered/i.test(c)) return t("e_exists");
    return t("e_other");
  }

  /* UI pieces ------------------------------------------------------------ */
  const note = () => el("p", { class: "cab-note", role: "status" });
  const link = (href, text, cls = "btn btn--primary") => el("a", { class: cls, href, target: "_blank", rel: "noopener" }, text);
  const field = (label, props) => el("label", { class: "cab-field" }, el("span", {}, label), el("input", props));

  // Runs an action with the button disabled, so a double tap can't order twice
  async function run(button, output, action) {
    button.disabled = true;
    output.textContent = "";
    try {
      await action();
    } catch (error) {
      output.textContent = errorText(error);
    } finally {
      button.disabled = false;
    }
  }

  /* Cabinet page --------------------------------------------------------- */
  let root = null;
  let renderId = 0;
  let flash = "";

  function authView() {
    const invite = store.get(REF) || "";
    let registering = !!invite;
    const box = el("div", { class: "cab-card cab-auth" });
    function draw() {
      const out = note();
      const submit = el("button", { class: "btn btn--primary btn--block", type: "submit" }, t(registering ? "register" : "login"));
      const form = el("form", {
        onsubmit: (event) => {
          event.preventDefault();
          const data = new FormData(form);
          run(submit, out, async () => {
            const email = String(data.get("email")).trim();
            const password = String(data.get("password"));
            const result = registering
              ? await http("/auth/v1/signup", { method: "POST", body: { email, password, data: { invite_code: String(data.get("code") || "").trim() } } })
              : await http("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } });
            if (!result.access_token) {
              out.textContent = t("confirmMail");
              return;
            }
            saveSession(result);
            store.set(REF, null);
            render();
          });
        },
      },
      field(t("email"), { type: "email", name: "email", required: true, autocomplete: "email" }),
      field(t("password"), { type: "password", name: "password", required: true, minlength: "6", autocomplete: registering ? "new-password" : "current-password" }),
      registering && field(t("code"), { name: "code", value: invite, maxlength: "8", autocomplete: "off" }),
      submit, out);
      const tab = (value, key) => el("button", { type: "button", class: "chip", "aria-pressed": String(registering === value), onclick: () => { registering = value; draw(); } }, t(key));
      box.replaceChildren(el("div", { class: "cab-tabs" }, tab(false, "login"), tab(true, "register")), form);
    }
    draw();
    return box;
  }

  function list(items, row, emptyKey = "empty") {
    return items.length ? el("ul", { class: "cab-list" }, items.map((i) => el("li", {}, row(i)))) : el("p", { class: "cab-muted" }, t(emptyKey));
  }
  const badge = (status) => el("span", { class: `cab-badge cab-badge--${status}` }, t(status));
  const info = (title, sub) => el("div", {}, el("strong", {}, title), el("small", {}, sub));
  const card = (title, ...body) => el("section", { class: "cab-card" }, el("h2", {}, title), body);

  function orderRow(o) {
    return [info(`№${o.id} · ${o.product_name}`, `${date(o.created_at)} · ${money(o.price)} · ${t(o.paid_from_balance ? "byBalance" : "byTg")}${o.recipient ? ` · ${o.recipient}` : ""}`), badge(o.status)];
  }

  function adminCard(topups, orders, emails) {
    const out = note();
    const act = (label, fn, args, cls) => el("button", {
      type: "button", class: `btn ${cls}`,
      onclick: (e) => {
        if (!window.confirm(`${label} — ${t("sure")}`)) return;
        run(e.currentTarget, out, async () => { await rpc(fn, args); render(); });
      },
    }, label);
    return card(t("admin"),
      el("h3", {}, t("adminTopups")),
      list(topups, (r) => [info(`№${r.id} · ${money(r.amount)}`, `${emails[r.user_id] || ""} · ${date(r.created_at)}`),
        el("div", { class: "cab-actions" }, act(t("approve"), "admin_decide_topup", { p_id: r.id, p_approve: true }, "btn--primary"), act(t("reject"), "admin_decide_topup", { p_id: r.id, p_approve: false }, "btn--ghost"))]),
      el("h3", {}, t("adminOrders")),
      list(orders, (o) => [info(`№${o.id} · ${o.product_name}`, `${emails[o.user_id] || ""} · ${money(o.price)} · ${t(o.paid_from_balance ? "byBalance" : "byTg")} · ${o.recipient || "—"}`),
        el("div", { class: "cab-actions" }, act(t("complete"), "admin_decide_order", { p_id: o.id, p_done: true }, "btn--primary"), act(t("cancel"), "admin_decide_order", { p_id: o.id, p_done: false }, "btn--ghost"))]),
      out);
  }

  async function appView() {
    const id = session.id;
    const mine = `user_id=eq.${id}&order=id.desc&limit=100`;
    const [profiles, topups, orders, ledger, friends] = await Promise.all([
      authed(`/rest/v1/profiles?id=eq.${id}&select=*`),
      authed(`/rest/v1/topups?${mine}&select=*`),
      authed(`/rest/v1/orders?${mine}&select=*`),
      authed(`/rest/v1/ledger?${mine}&select=*`),
      rpc("my_friends"),
    ]);
    const me = profiles[0];
    if (!me) throw new Error("no profile");
    const parts = [];

    if (me.is_admin) {
      const [allTopups, allOrders] = await Promise.all([
        authed("/rest/v1/topups?status=eq.pending&order=id.asc&select=*"),
        authed("/rest/v1/orders?status=eq.pending&order=id.asc&select=*"),
      ]);
      const ids = [...new Set([...allTopups, ...allOrders].map((r) => r.user_id))];
      const users = ids.length ? await authed(`/rest/v1/profiles?id=in.(${ids.join(",")})&select=id,email`) : [];
      parts.push(adminCard(allTopups, allOrders, Object.fromEntries(users.map((u) => [u.id, u.email]))));
    }

    // balance + top-up
    const out = note();
    const result = el("div", { class: "cab-result" });
    const send = el("button", { class: "btn btn--primary", type: "submit" }, t("send"));
    const form = el("form", {
      class: "cab-form",
      onsubmit: (event) => {
        event.preventDefault();
        const amount = Number(new FormData(form).get("amount"));
        run(send, out, async () => {
          const requestId = await rpc("create_topup", { p_amount: amount });
          flash = { id: requestId, amount };
          await render();
        });
      },
    }, field(t("amount"), { type: "number", name: "amount", min: "5000", max: "10000000", step: "1", inputmode: "numeric", required: true }), send);
    if (flash) {
      result.append(el("p", {}, t("topupMade", { id: flash.id })),
        link(tgUrl(t("topupMsg", { id: flash.id, sum: money(flash.amount), email: me.email })), t("openTg")));
    }
    const invite = el("section", { class: "cab-card", id: "earn" });
    const balance = el("section", { class: "cab-card" },
      el("p", { class: "cab-muted" }, me.email),
      el("h2", {}, t("balance")),
      el("p", { class: "cab-balance" }, money(me.balance)),
      el("div", { class: "cab-actions" },
        el("button", { type: "button", class: "btn btn--primary", onclick: () => invite.scrollIntoView({ block: "start" }) }, t("earn")),
        el("button", { type: "button", class: "btn btn--ghost", onclick: () => render() }, t("refresh")),
        el("button", { type: "button", class: "btn btn--ghost", onclick: () => { http("/auth/v1/logout", { method: "POST", token: session.access_token }).catch(() => {}); saveSession(null); flash = ""; render(); } }, t("logout"))),
      el("h3", {}, t("topup")), form, out, result);
    parts.push(balance);

    // invite friends
    const shareText = t("shareMsg", { code: me.invite_code, tg: INVITE_TG });
    const page = `${location.href.split(/[?#]/)[0]}?ref=${me.invite_code}`;
    const copy = el("button", {
      type: "button", class: "btn btn--ghost",
      onclick: () => (navigator.clipboard ? navigator.clipboard.writeText(me.invite_code).then(() => { copy.textContent = t("copied"); }) : null),
    }, t("copy"));
    invite.append(el("h2", {}, t("invite")), el("p", {}, t("inviteText")),
      el("p", { class: "cab-muted" }, t("yourCode")), el("p", { class: "cab-code" }, me.invite_code),
      el("div", { class: "cab-actions" }, link(`https://t.me/share/url?url=${encodeURIComponent(page)}&text=${encodeURIComponent(shareText)}`, t("share")), copy));
    if (!me.referred_by && !topups.some((r) => r.status === "approved")) {
      const codeOut = note();
      const apply = el("button", { class: "btn btn--ghost", type: "submit" }, t("apply"));
      const codeForm = el("form", {
        class: "cab-form",
        onsubmit: (event) => {
          event.preventDefault();
          const code = String(new FormData(codeForm).get("code"));
          run(apply, codeOut, async () => {
            await rpc("apply_invite_code", { p_code: code });
            store.set(REF, null);
            codeForm.replaceWith(el("p", {}, t("codeOk")));
          });
        },
      }, field(t("haveCode"), { name: "code", value: store.get(REF) || "", maxlength: "8", required: true, autocomplete: "off" }), apply);
      invite.append(codeForm, codeOut);
    }
    invite.append(el("h3", {}, t("friends")), list(friends, (f) => [info(f.email, date(f.joined)), el("span", { class: "cab-muted" }, t(f.paid ? "paid" : "waiting"))], "noFriends"));
    parts.push(invite);

    parts.push(card(t("active"), list(orders.filter((o) => o.status === "pending"), orderRow)));
    parts.push(card(t("history"), list(orders.filter((o) => o.status !== "pending"), orderRow)));
    // waiting and rejected requests, plus every real change of the balance
    const moves = [
      ...topups.filter((r) => r.status !== "approved").map((r) => ({ when: r.created_at, row: () => [info(`${t("request")} №${r.id} · ${money(r.amount)}`, date(r.created_at)), badge(r.status)] })),
      ...ledger.map((l) => ({ when: l.created_at, row: () => [info(t(`k_${l.kind}`), date(l.created_at)), el("strong", {}, `${l.amount > 0 ? "+" : "−"}${money(Math.abs(l.amount))}`)] })),
    ].sort((a, b) => new Date(b.when) - new Date(a.when));
    parts.push(card(t("money"), list(moves, (m) => m.row())));
    return el("div", { class: "cab-grid" }, parts);
  }

  async function render() {
    if (!root) return;
    const mine = (renderId += 1);
    if (!READY) return root.replaceChildren(el("div", { class: "cab-card" }, el("p", {}, t("off"))));
    if (!session) return root.replaceChildren(authView());
    if (!root.querySelector(".cab-grid")) root.replaceChildren(el("p", { class: "cab-muted" }, t("loading")));
    try {
      const view = await appView();
      if (mine === renderId) root.replaceChildren(view);
    } catch (error) {
      if (mine !== renderId) return undefined;
      if (!session) return root.replaceChildren(authView());
      root.replaceChildren(el("div", { class: "cab-card" }, el("p", {}, errorText(error)),
        el("div", { class: "cab-actions" },
          el("button", { type: "button", class: "btn btn--primary", onclick: () => render() }, t("retry")),
          el("button", { type: "button", class: "btn btn--ghost", onclick: () => { saveSession(null); render(); } }, t("logout")))));
    }
    return undefined;
  }

  /* One field per service: Telegram username, or a digits-only Standoff 2 ID */
  function recipientField(productId) {
    const game = productId.startsWith("standoff-");
    const input = el("input", {
      name: game ? "standoff-id" : "username", type: "text", autocomplete: "off", spellcheck: "false", autocapitalize: "off",
      inputmode: game ? "numeric" : "text", maxlength: game ? "15" : "64", placeholder: game ? "123456789" : "@username",
    });
    if (game) input.addEventListener("input", () => { input.value = input.value.replace(/\D/g, ""); });
    return {
      input,
      node: el("label", { class: "cab-field" }, el("span", {}, t(game ? "idLabel" : "userLabel")), input),
      // returns the cleaned value, or "" after telling the customer what is wrong
      read(out) {
        const raw = input.value.trim();
        const name = raw.replace(/^(https?:\/\/)?t\.me\//i, "").replace(/^@/, "");
        const ok = game ? /^\d{5,15}$/.test(raw) : /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(name);
        out.textContent = ok ? "" : t(game ? "idBad" : "userBad");
        if (!ok) input.focus();
        return ok ? (game ? raw : `@${name}`) : "";
      },
    };
  }

  /* Order window on the services page ------------------------------------ */
  function openWindow(cardNode) {
    const productId = cardNode.dataset.product;
    const name = cardNode.querySelector(".product-card__name").textContent.trim();
    const tag = cardNode.querySelector(".product-card__tag").textContent.trim();
    const dialog = el("dialog", { class: "cab-dialog", "aria-label": t("buy") });
    const out = note();
    const close = el("button", { type: "button", class: "btn btn--ghost", onclick: () => dialog.close() }, t("close"));
    const body = el("div", {}, el("p", { class: "cab-muted" }, t("loading")));
    dialog.append(el("h2", {}, `${tag} · ${name}`), body, out, close);
    dialog.addEventListener("close", () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
    return { productId, body, out };
  }

  // visitors without an account: ask here, then open Telegram with the value filled in
  function openGuestOrder(cardNode, guestUrl) {
    const { productId, body, out } = openWindow(cardNode);
    const field = recipientField(productId);
    const go = link(guestUrl, t("openTg"));
    go.addEventListener("click", (event) => {
      const to = field.read(out);
      if (!to) { event.preventDefault(); return; }
      const url = new URL(guestUrl);
      // the prepared message ends with "Telegram username: @" or "Standoff 2 ID: "
      url.searchParams.set("text", url.searchParams.get("text") + to.replace(/^@/, ""));
      go.href = url.href.replace(/\+/g, "%20");
    });
    field.input.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); go.click(); } });
    body.replaceChildren(field.node, el("div", { class: "cab-actions" }, go));
    field.input.focus();
  }

  function openOrder(cardNode, guestUrl) {
    const { productId, body, out } = openWindow(cardNode);

    Promise.all([
      authed(`/rest/v1/profiles?id=eq.${session.id}&select=*`),
      authed(`/rest/v1/products?id=eq.${encodeURIComponent(productId)}&select=*`),
    ]).then(([[me], [item]]) => {
      if (!me || !item) throw new Error("missing");
      const field = recipientField(productId);
      const buttons = [];
      const order = (pay) => (event) => {
        const to = field.read(out);
        if (!to) return;
        const button = event.currentTarget;
        buttons.forEach((b) => { b.disabled = true; });
        run(button, out, async () => {
          const orderId = await rpc("create_order", { p_product: productId, p_recipient: to, p_pay: pay });
          const message = t("orderMsg", { id: orderId, name: item.name, price: money(item.price), to, how: t(pay ? "howPaid" : "howTg"), email: me.email });
          body.replaceChildren(el("p", {}, t("ordered", { id: orderId })), link(tgUrl(message), t("openTg")));
        }).then(() => { buttons.forEach((b) => { b.disabled = b.dataset.low === "1"; }); });
      };
      const pay = el("button", { type: "button", class: "btn btn--primary", disabled: me.balance < item.price, "data-low": me.balance < item.price ? "1" : "0", onclick: order(true) }, t("pay"));
      const viaTg = el("button", { type: "button", class: "btn btn--ghost", onclick: order(false) }, t("viaTg"));
      buttons.push(pay, viaTg);
      body.replaceChildren(
        el("p", {}, `${money(item.price)} · ${t("balance")}: ${money(me.balance)}`),
        field.node,
        me.balance < item.price ? el("p", { class: "cab-muted" }, t("low")) : "",
        el("div", { class: "cab-actions" }, pay, viaTg));
    }).catch((error) => {
      // the server is unreachable: ordering must still work the old way
      out.textContent = errorText(error);
      body.replaceChildren(link(guestUrl, t("openTg")));
    });
  }

  function init() {
    const ref = new URLSearchParams(location.search).get("ref");
    if (ref && /^[a-z0-9]{8}$/i.test(ref)) store.set(REF, ref.toUpperCase());

    root = document.querySelector("[data-cabinet]");
    document.addEventListener("click", (event) => {
      if (!window.HTMLDialogElement) return; // very old browsers keep the direct Telegram link
      const anchor = event.target.closest(".product-card a.btn");
      if (!anchor) return;
      event.preventDefault();
      const open = READY && session ? openOrder : openGuestOrder;
      open(anchor.closest(".product-card"), anchor.href);
    });
    new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    render();
  }

  // the observer above also picks up the language script.js applies after this runs
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();