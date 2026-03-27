(function () {
  const STORAGE_KEY = "home_dinner_app_v3";

  const defaults = {
    scenario: "pair",
    selectedVariantId: null,
    mainSwap: null,
    sideSwap: null,
    channel: "pickup",
    order: null,
  };

  const scenarioLabels = {
    pair: "Ужин для двоих",
    family: "Семейный ужин",
    light: "Легкий домашний ужин",
    hearty: "Плотный ужин",
    mixed: "Всем разное",
  };

  const bundles = {
    pair: [
      {
        id: "pair_1",
        title: "Теплый ужин на двоих",
        subtitle: "Готово к подаче",
        price: 990,
        description: "Горячее блюдо, гарнир и салат для двух человек.",
        serve: "Можно подать сразу.",
        composition: "Состав понятный: белок, гарнир, овощи.",
        mainOptions: ["Курица", "Индейка", "Рыба"],
        sideOptions: ["Рис", "Пюре", "Булгур"],
      },
      {
        id: "pair_2",
        title: "Ужин за 10 минут для двоих",
        subtitle: "Быстрый доготов",
        price: 1060,
        description: "Подготовленная основа и короткая доготовка.",
        serve: "Готовность за 5-10 минут.",
        composition: "Состав: мясо, соус, гарнирная база.",
        mainOptions: ["Говядина", "Курица", "Индейка"],
        sideOptions: ["Картофель", "Рис", "Овощи"],
      },
    ],
    family: [
      {
        id: "family_1",
        title: "Семейный классический ужин",
        subtitle: "На 3-4 человека",
        price: 1290,
        description: "Горячее, гарнир и салат для всей семьи.",
        serve: "Готово к подаче или разогрев 2-3 минуты.",
        composition: "Состав: мясо, гарнир, овощной салат.",
        mainOptions: ["Курица", "Котлеты", "Фрикадельки"],
        sideOptions: ["Пюре", "Гречка", "Рис"],
      },
      {
        id: "family_2",
        title: "Семейный быстрый ужин",
        subtitle: "Готовность до 10 минут",
        price: 1360,
        description: "Почти готовый набор с коротким финальным шагом.",
        serve: "8-10 минут до подачи.",
        composition: "Состав: подготовленная основа, гарнир, овощи.",
        mainOptions: ["Индейка", "Говядина", "Курица"],
        sideOptions: ["Булгур", "Картофель", "Рис"],
      },
      {
        id: "family_3",
        title: "Семейный ужин без готовки",
        subtitle: "Полностью готовый вариант",
        price: 1240,
        description: "Сбалансированный ужин на вечер без плиты.",
        serve: "Можно сразу на стол.",
        composition: "Состав: горячее, гарнир, салат.",
        mainOptions: ["Курица", "Рыба", "Тефтели"],
        sideOptions: ["Пюре", "Овощи", "Рис"],
      },
    ],
    light: [
      {
        id: "light_1",
        title: "Легкий домашний ужин",
        subtitle: "Мягкий вечерний вариант",
        price: 930,
        description: "Легкое горячее и овощной гарнир.",
        serve: "Можно подать сразу.",
        composition: "Состав: нежирный белок, овощи, легкий соус.",
        mainOptions: ["Рыба", "Индейка", "Тофу"],
        sideOptions: ["Овощи", "Булгур", "Салат"],
      },
      {
        id: "light_2",
        title: "Легкий ужин за 10 минут",
        subtitle: "Быстрый доготов",
        price: 980,
        description: "Подготовленные ингредиенты для легкого ужина.",
        serve: "5-10 минут до подачи.",
        composition: "Состав: филе, овощи, легкий гарнир.",
        mainOptions: ["Индейка", "Рыба", "Курица"],
        sideOptions: ["Овощи", "Рис", "Булгур"],
      },
    ],
    hearty: [
      {
        id: "hearty_1",
        title: "Плотный домашний ужин",
        subtitle: "Сытный формат на вечер",
        price: 1190,
        description: "Большая порция горячего, гарнир и салат.",
        serve: "Сразу или после разогрева.",
        composition: "Состав: мясо, гарнир, салат.",
        mainOptions: ["Говядина", "Свинина", "Курица"],
        sideOptions: ["Картофель", "Рис", "Гречка"],
      },
      {
        id: "hearty_2",
        title: "Плотный ужин за 10 минут",
        subtitle: "Быстрый доготов",
        price: 1260,
        description: "Сытный набор с коротким доготовом.",
        serve: "8-10 минут до подачи.",
        composition: "Состав: мясная основа, гарнир, овощи.",
        mainOptions: ["Говядина", "Индейка", "Курица"],
        sideOptions: ["Пюре", "Картофель", "Рис"],
      },
      {
        id: "hearty_3",
        title: "Плотный ужин без готовки",
        subtitle: "Готовый комплект",
        price: 1220,
        description: "Сытное решение без приготовления.",
        serve: "Можно сразу на стол.",
        composition: "Состав: горячее, плотный гарнир, салат.",
        mainOptions: ["Котлеты", "Курица", "Тефтели"],
        sideOptions: ["Пюре", "Рис", "Макароны"],
      },
    ],
    mixed: [
      {
        id: "mixed_1",
        title: "Всем разное: базовый вариант",
        subtitle: "Разные вкусы в одном решении",
        price: 1410,
        description: "В одном заказе разные блюда для каждого.",
        serve: "Можно подать сразу.",
        composition: "Состав: 3 разных горячих и общий гарнир.",
        mainOptions: ["Курица", "Рыба", "Паста"],
        sideOptions: ["Овощи", "Рис", "Пюре"],
      },
      {
        id: "mixed_2",
        title: "Всем разное: быстрый формат",
        subtitle: "Часть готово, часть 5-10 минут",
        price: 1490,
        description: "Комбинированный набор для разных предпочтений.",
        serve: "Основные блюда готовы, часть доготовки до 10 минут.",
        composition: "Состав: разные основы, общий гарнир, салат.",
        mainOptions: ["Индейка", "Говядина", "Овощной вариант"],
        sideOptions: ["Рис", "Булгур", "Овощи"],
      },
      {
        id: "mixed_3",
        title: "Всем разное: семейный набор",
        subtitle: "Разные порции на вечер",
        price: 1520,
        description: "Сразу закрывает разные запросы в семье.",
        serve: "Сразу на стол или быстрый разогрев.",
        composition: "Состав: 3 порции, гарнир и салат.",
        mainOptions: ["Курица", "Рыба", "Котлеты"],
        sideOptions: ["Пюре", "Рис", "Овощи"],
      },
    ],
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaults };
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return { ...defaults };
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function money(value) {
    return `${value.toLocaleString("ru-RU")} ₽`;
  }

  function scenarioVariants(state) {
    return bundles[state.scenario] || bundles.pair;
  }

  function selectedVariant(state) {
    const variants = scenarioVariants(state);
    return (
      variants.find((v) => v.id === state.selectedVariantId) || variants[0]
    );
  }

  function setupChipGroup(state, field) {
    const group = document.querySelector(`.chips[data-field="${field}"]`);
    if (!group) return;

    const chips = Array.from(group.querySelectorAll(".chip"));
    chips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.value === state[field]);
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state[field] = chip.dataset.value;
        saveState(state);
      });
    });
  }

  function renderSwapOptions(container, field, options, state) {
    if (!container) return;

    container.innerHTML = "";
    options.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = `chip ${state[field] === item || (!state[field] && index === 0) ? "active" : ""}`;
      button.dataset.value = item;
      button.type = "button";
      button.textContent = item;

      if (!state[field] && index === 0) {
        state[field] = item;
      }

      button.addEventListener("click", () => {
        Array.from(container.querySelectorAll(".chip")).forEach((chip) =>
          chip.classList.remove("active"),
        );
        button.classList.add("active");
        state[field] = item;
        saveState(state);
      });

      container.appendChild(button);
    });
  }

  function initHome(state) {
    setupChipGroup(state, "scenario");

    const go = document.getElementById("go-variants");
    if (!go) return;

    go.addEventListener("click", () => {
      const first = scenarioVariants(state)[0];
      state.selectedVariantId = first.id;
      state.mainSwap = null;
      state.sideSwap = null;
      saveState(state);
      window.location.href = "scenarios.html";
    });
  }

  function initScenarios(state) {
    const title = document.getElementById("scenario-title");
    const list = document.getElementById("scenario-list");
    if (!title || !list) return;

    title.textContent = scenarioLabels[state.scenario] || scenarioLabels.pair;

    const variants = scenarioVariants(state);
    list.innerHTML = "";

    variants.forEach((variant, idx) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="row">
          <div>
            <h3>${variant.title}</h3>
            <p class="small muted">${variant.subtitle}</p>
          </div>
          <p class="price">${money(variant.price)}</p>
        </div>
        <p>${variant.description}</p>
        <button class="btn ${idx === 0 ? "primary" : "ghost"}" data-id="${variant.id}">${idx === 0 ? "Выбрать вариант" : "Выбрать"}</button>
      `;
      list.appendChild(card);
    });

    list.querySelectorAll("button[data-id]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedVariantId = button.dataset.id;
        state.mainSwap = null;
        state.sideSwap = null;
        saveState(state);
        window.location.href = "product.html";
      });
    });

    if (!state.selectedVariantId && variants[0]) {
      state.selectedVariantId = variants[0].id;
      saveState(state);
    }
  }

  function initProduct(state) {
    const variant = selectedVariant(state);

    const name = document.getElementById("name");
    const subtitle = document.getElementById("subtitle");
    const price = document.getElementById("price");
    const desc = document.getElementById("desc");
    const serve = document.getElementById("serve");
    const composition = document.getElementById("composition");
    const mainSwap = document.getElementById("main-swap");
    const sideSwap = document.getElementById("side-swap");

    if (!name) return;

    name.textContent = variant.title;
    subtitle.textContent = variant.subtitle;
    price.textContent = money(variant.price);
    desc.textContent = variant.description;
    serve.textContent = variant.serve;
    composition.textContent = variant.composition;

    renderSwapOptions(mainSwap, "mainSwap", variant.mainOptions, state);
    renderSwapOptions(sideSwap, "sideSwap", variant.sideOptions, state);

    state.selectedVariantId = variant.id;
    saveState(state);
  }

  function initCheckout(state) {
    const variant = selectedVariant(state);
    setupChipGroup(state, "channel");

    const name = document.getElementById("checkout-name");
    const subtitle = document.getElementById("checkout-subtitle");
    const swaps = document.getElementById("checkout-swaps");
    const price = document.getElementById("checkout-price");
    const create = document.getElementById("create-order");

    if (!name || !create) return;

    name.textContent = variant.title;
    subtitle.textContent = variant.subtitle;
    swaps.textContent = `Замены: основа — ${state.mainSwap || variant.mainOptions[0]}, гарнир — ${state.sideSwap || variant.sideOptions[0]}.`;
    price.textContent = money(variant.price);

    create.addEventListener("click", () => {
      const id = `X5-${Math.floor(1000 + Math.random() * 9000)}`;
      state.order = {
        id,
        scenario: state.scenario,
        variantId: variant.id,
        channel: state.channel,
        mainSwap: state.mainSwap || variant.mainOptions[0],
        sideSwap: state.sideSwap || variant.sideOptions[0],
        createdAt: Date.now(),
      };
      saveState(state);
      window.location.href = "tracking.html";
    });
  }

  function buildOrderSteps(order) {
    const elapsed = Math.floor((Date.now() - order.createdAt) / 1000);
    let current = 0;
    if (elapsed >= 20) current = 1;
    if (elapsed >= 40) current = 2;

    return {
      current,
      rows: [
        { title: "Заказ принят", note: `Номер ${order.id}` },
        {
          title: "Готовим ваш ужин",
          note: "Собираем решение под выбранный сценарий",
        },
        {
          title: "Можно получать и ужинать",
          note: "Если все понравится, повторите сценарий завтра",
        },
      ],
    };
  }

  function initTracking(state) {
    const title = document.getElementById("order-title");
    const subtitle = document.getElementById("order-subtitle");
    const timeline = document.getElementById("timeline");
    const refresh = document.getElementById("refresh");

    if (!title || !subtitle || !timeline || !refresh) return;

    function render() {
      if (!state.order) {
        title.textContent = "Пока нет активного заказа";
        subtitle.textContent = "Сначала выберите сценарий и оформите ужин.";
        timeline.innerHTML =
          '<p class="muted">Нет данных для отслеживания.</p>';
        return;
      }

      const variants = bundles[state.order.scenario] || bundles.pair;
      const variant =
        variants.find((v) => v.id === state.order.variantId) || variants[0];

      const channelMap = {
        pickup: "самовывоз",
        store: "получение в магазине",
        delivery: "доставка",
      };

      title.textContent = variant.title;
      subtitle.textContent = `Способ: ${channelMap[state.order.channel]}. Замены: ${state.order.mainSwap}, ${state.order.sideSwap}.`;

      const { current, rows } = buildOrderSteps(state.order);
      timeline.innerHTML = "";

      rows.forEach((row, idx) => {
        const step = document.createElement("div");
        step.className =
          `step ${idx < current ? "done" : ""} ${idx === current ? "now" : ""}`.trim();
        step.innerHTML = `
          <span class="dot"></span>
          <div>
            <p><strong>${row.title}</strong></p>
            <p class="small muted">${row.note}</p>
          </div>
        `;
        timeline.appendChild(step);
      });

      if (current >= 2) {
        const repeat = document.createElement("p");
        repeat.className = "small";
        repeat.textContent =
          "Удачный опыт можно закрепить: в следующий раз выбирайте этот же сценарий в 1 клик.";
        timeline.appendChild(repeat);
      }
    }

    refresh.addEventListener("click", render);
    render();
  }

  const state = loadState();
  const page = document.querySelector("[data-page]")?.dataset.page;

  if (page === "home") initHome(state);
  if (page === "scenarios") initScenarios(state);
  if (page === "product") initProduct(state);
  if (page === "checkout") initCheckout(state);
  if (page === "tracking") initTracking(state);
})();
