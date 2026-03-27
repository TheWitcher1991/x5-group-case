(function () {
  const STORAGE_KEY = 'home_dinner_app_v2';

  const defaults = {
    people: '2',
    time: '10',
    kind: 'ready',
    channel: 'pickup',
    slot: '19:20',
    selectedId: null,
    order: null
  };

  const catalog = [
    {
      id: 'pair_ready',
      name: 'Ужин для двоих',
      subtitle: 'Готовое решение на 2 человека',
      kind: 'ready',
      peopleTag: '2',
      minutes: 0,
      price: 990,
      description: 'Горячее блюдо, гарнир, салат и десерт на двоих.',
      serve: 'Можно подать на стол сразу.',
      composition: 'Состав понятный: мясо, гарнир, свежие овощи, десерт.'
    },
    {
      id: 'family_finish',
      name: 'Семейный ужин',
      subtitle: 'Быстрый доготов 5-10 минут',
      kind: 'finish',
      peopleTag: '4',
      minutes: 10,
      price: 1290,
      description: 'Основа для ужина на семью: мясо, гарнир, салат.',
      serve: 'Готовность за 8-10 минут.',
      composition: 'Состав: мясо в маринаде, гарнирная база, свежие овощи.'
    },
    {
      id: 'mixed_ready',
      name: 'Всем разное, но вместе',
      subtitle: 'Разные блюда в одном заказе',
      kind: 'ready',
      peopleTag: 'mix',
      minutes: 0,
      price: 1410,
      description: 'Три разных горячих и общий салат для общего стола.',
      serve: 'Без доготовки, можно сразу есть.',
      composition: 'Состав: 3 горячих на выбор, общий гарнир и салат.'
    },
    {
      id: 'quick_finish',
      name: 'Ужин за 10 минут',
      subtitle: 'Для занятых будней',
      kind: 'finish',
      peopleTag: '2',
      minutes: 10,
      price: 1090,
      description: 'Подготовленные продукты и короткая инструкция.',
      serve: '5-10 минут до подачи.',
      composition: 'Состав: подготовленное мясо, овощи, соус, гарнир.'
    },
    {
      id: 'family_ready',
      name: 'Ужин без готовки',
      subtitle: 'Готовый набор для семьи',
      kind: 'ready',
      peopleTag: '4',
      minutes: 0,
      price: 1180,
      description: 'Полностью готовый комплект на 3-4 человека.',
      serve: 'Сразу на стол, без плиты.',
      composition: 'Состав: горячее, гарнир, салат, хлеб.'
    },
    {
      id: 'mixed_finish',
      name: 'Основа + быстрый доготов',
      subtitle: 'Когда нужен вкус домашней еды',
      kind: 'finish',
      peopleTag: 'mix',
      minutes: 10,
      price: 1150,
      description: 'Почти готовый набор, остается финальный шаг.',
      serve: 'Около 10 минут до подачи.',
      composition: 'Состав: подготовленная основа, гарнир, свежие овощи.'
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaults };
      return { ...defaults, ...JSON.parse(raw) };
    } catch (_) {
      return { ...defaults };
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function money(value) {
    return `${value.toLocaleString('ru-RU')} ₽`;
  }

  function score(item, state) {
    let total = 0;

    if (item.kind === state.kind) total += 3;
    if (item.peopleTag === state.people) total += 3;

    if (state.time === '0' && item.minutes === 0) total += 3;
    if (state.time === '10' && item.minutes <= 10) total += 2;
    if (state.time === '20' && item.minutes <= 30) total += 1;

    return total;
  }

  function recommended(state) {
    return [...catalog]
      .map((item) => ({ item, points: score(item, state) }))
      .sort((a, b) => b.points - a.points)
      .map((x) => x.item)
      .slice(0, 3);
  }

  function selectedItem(state) {
    return catalog.find((x) => x.id === state.selectedId) || recommended(state)[0] || catalog[0];
  }

  function setupChips(state, fields) {
    fields.forEach((field) => {
      const group = document.querySelector(`.chips[data-field="${field}"]`);
      if (!group) return;

      const chips = Array.from(group.querySelectorAll('.chip'));
      chips.forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.value === state[field]);
        chip.addEventListener('click', () => {
          chips.forEach((x) => x.classList.remove('active'));
          chip.classList.add('active');
          state[field] = chip.dataset.value;
          saveState(state);
        });
      });
    });
  }

  function initSelect(state) {
    setupChips(state, ['people', 'time', 'kind']);

    const button = document.getElementById('go-scenarios');
    if (!button) return;

    button.addEventListener('click', () => {
      state.selectedId = recommended(state)[0].id;
      saveState(state);
      window.location.href = 'scenarios.html';
    });
  }

  function initScenarios(state) {
    const text = document.getElementById('picked-text');
    const list = document.getElementById('scenario-list');
    if (!text || !list) return;

    const peopleText = { '2': '2 человека', '4': '4 человека', mix: 'всем разное' };
    const timeText = { '0': 'без готовки', '10': 'до 10 минут', '20': 'до 30 минут' };
    const kindText = { ready: 'полностью готово', finish: 'быстрый доготов' };

    text.textContent = `Вы выбрали: ${peopleText[state.people]}, ${timeText[state.time]}, ${kindText[state.kind]}.`;

    const items = recommended(state);
    list.innerHTML = '';

    items.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="row">
          <div>
            <h3>${item.name}</h3>
            <p class="muted small">${item.subtitle}</p>
          </div>
          <p class="price">${money(item.price)}</p>
        </div>
        <p>${item.description}</p>
        <div class="row">
          <p class="small muted">${item.kind === 'ready' ? 'Полностью готово' : 'Быстрый доготов'}</p>
          <button class="btn ${index === 0 ? 'primary' : 'ghost'}" data-id="${item.id}">${index === 0 ? 'Выбрать' : 'Открыть'}</button>
        </div>
      `;
      list.appendChild(card);
    });

    list.querySelectorAll('button[data-id]').forEach((button) => {
      button.addEventListener('click', () => {
        state.selectedId = button.dataset.id;
        saveState(state);
        window.location.href = 'product.html';
      });
    });

    if (!state.selectedId && items[0]) {
      state.selectedId = items[0].id;
      saveState(state);
    }
  }

  function initProduct(state) {
    const item = selectedItem(state);

    const name = document.getElementById('name');
    const subtitle = document.getElementById('subtitle');
    const price = document.getElementById('price');
    const desc = document.getElementById('desc');
    const kind = document.getElementById('kind');
    const serve = document.getElementById('serve');
    const composition = document.getElementById('composition');

    if (!name) return;

    state.selectedId = item.id;
    saveState(state);

    name.textContent = item.name;
    subtitle.textContent = item.subtitle;
    price.textContent = money(item.price);
    desc.textContent = item.description;
    kind.textContent = item.kind === 'ready' ? 'Формат: полностью готово' : 'Формат: быстрый доготов 5-10 минут';
    serve.textContent = item.serve;
    composition.textContent = item.composition;
  }

  function initCheckout(state) {
    const item = selectedItem(state);
    setupChips(state, ['channel', 'slot']);

    const name = document.getElementById('checkout-name');
    const kind = document.getElementById('checkout-kind');
    const price = document.getElementById('checkout-price');
    const create = document.getElementById('create-order');

    if (!name || !create) return;

    name.textContent = item.name;
    kind.textContent = item.kind === 'ready' ? 'Полностью готово к подаче' : 'Нужно 5-10 минут доготовки';
    price.textContent = money(item.price);

    create.addEventListener('click', () => {
      const id = `X5-${Math.floor(1000 + Math.random() * 9000)}`;
      state.order = {
        id,
        itemId: item.id,
        channel: state.channel,
        slot: state.slot,
        createdAt: Date.now()
      };
      saveState(state);
      window.location.href = 'tracking.html';
    });
  }

  function buildSteps(order) {
    const elapsed = Math.floor((Date.now() - order.createdAt) / 1000);
    let current = 0;
    if (elapsed >= 20) current = 1;
    if (elapsed >= 40) current = 2;

    return {
      current,
      rows: [
        { title: 'Заказ принят', note: `Номер ${order.id}` },
        { title: 'Ужин готовится', note: `Выдача в ${order.slot}` },
        { title: 'Готов к получению', note: 'Можно забирать' }
      ]
    };
  }

  function initTracking(state) {
    const title = document.getElementById('order-title');
    const subtitle = document.getElementById('order-subtitle');
    const timeline = document.getElementById('timeline');
    const refresh = document.getElementById('refresh');

    if (!title || !timeline || !refresh) return;

    function render() {
      if (!state.order) {
        title.textContent = 'Пока нет активного заказа';
        subtitle.textContent = 'Оформите ужин, и здесь появится статус.';
        timeline.innerHTML = '<p class="muted">Нет данных для отслеживания.</p>';
        return;
      }

      const item = catalog.find((x) => x.id === state.order.itemId) || catalog[0];
      const channelText = {
        pickup: 'самовывоз',
        store: 'получение в магазине',
        delivery: 'доставка'
      };

      title.textContent = `${item.name}`;
      subtitle.textContent = `Способ: ${channelText[state.order.channel]}. Время: ${state.order.slot}.`;

      const { current, rows } = buildSteps(state.order);
      timeline.innerHTML = '';

      rows.forEach((row, idx) => {
        const step = document.createElement('div');
        step.className = `step ${idx < current ? 'done' : ''} ${idx === current ? 'now' : ''}`.trim();
        step.innerHTML = `
          <span class="dot"></span>
          <div>
            <p><strong>${row.title}</strong></p>
            <p class="muted small">${row.note}</p>
          </div>
        `;
        timeline.appendChild(step);
      });

      if (current >= 2) {
        const done = document.createElement('p');
        done.className = 'small';
        done.textContent = 'Заказ завершен. Можно оформить новый ужин.';
        timeline.appendChild(done);
      }
    }

    refresh.addEventListener('click', render);
    render();
  }

  const state = loadState();
  const page = document.querySelector('[data-page]')?.dataset.page;

  if (page === 'select') initSelect(state);
  if (page === 'scenarios') initScenarios(state);
  if (page === 'product') initProduct(state);
  if (page === 'checkout') initCheckout(state);
  if (page === 'tracking') initTracking(state);
})();
