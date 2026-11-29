(() => {
  'use strict';
  const products = window.CATALOG || [];
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const money = value => `${new Intl.NumberFormat('uk-UA').format(value)} ₴`;
  const state = {
    lang: localStorage.getItem('tk-lang') || 'uk',
    cart: JSON.parse(localStorage.getItem('tk-cart-real') || '[]'),
    favorites: JSON.parse(localStorage.getItem('tk-favorites') || '[]'),
    compare: JSON.parse(localStorage.getItem('tk-compare') || '[]'),
    page: 1,
    section: '',
    filters: {subcategory: [], size: '', min: '', max: '', sort: 'popular'},
    gallery: 0,
    size: '',
    qty: 1
  };

  const I = {
    uk: {
      compare:'Порівняння', favorite:'Обране', login:'Вхід', women:'Жінкам', men:'Чоловікам', kids:'Дітям',
      womenTitle:'Жіночий одяг', menTitle:'Чоловічий одяг', kidsTitle:'Дитячий одяг', search:'Пошук', cart:'Кошик', menu:'Меню', close:'Закрити',
      home:'Головна', all:'Усі товари', new:'Новинки', hits:'Хіти продажів', sale:'Розпродаж', buy:'Купити', available:'В наявності', sku:'Артикул',
      benefits:'Переваги магазину', aboutStore:'Про магазин', aboutText:'«ТриКота Одеса» — жіночий, чоловічий і дитячий одяг від турецьких та українських виробників. Доставка Новою поштою та Укрпоштою.',
      deliveryBenefit:'Доставка', deliveryBenefitText:'Новою поштою та Укрпоштою.', freeDelivery:'Безкоштовна доставка', freeDeliveryText:'Для замовлень від 10 000 ₴.', exchange:'Обмін і повернення', exchangeText:'Протягом 14 днів згідно із законодавством України.', direct:'Прямі поставки', directText:'Від виробників із Туреччини та України.', consult:'Консультація', consultText:'У Telegram, Viber або телефоном.',
      catalog:'Каталог', filters:'Фільтри', category:'Категорія', size:'Розмір', price:'Ціна, ₴', from:'від', to:'до', sort:'Сортування', popular:'За популярністю', low:'Ціна: від нижчої', high:'Ціна: від вищої', newest:'Новинки', reset:'Скинути', found:'Знайдено товарів', empty:'За вибраними фільтрами товарів немає.',
      description:'Опис', delivery:'Доставка й оплата', returns:'Обмін 14 днів', quantity:'Кількість', add:'Додати в кошик', wishlist:'В обране', similar:'Схожі товари', chooseSize:'Оберіть розмір', sizeAsk:'Розмір уточнюйте у менеджера',
      deliveryText:'Доставка Новою поштою або Укрпоштою. Оплата на рахунок або картку через Приват24 чи monobank. Накладений платіж Новою поштою — з передоплатою 100–200 грн; Укрпошта — повна оплата.',
      returnsText:'Обмін і повернення протягом 14 днів згідно із законодавством України.',
      cartTitle:'Кошик', cartEmpty:'Кошик порожній.', total:'Разом', remove:'Видалити', checkout:'Оформити замовлення', checkoutOff:'У макеті оформлення замовлення вимкнене.', continue:'Перейти до каталогу',
      about:'Про нас', payment:'Оплата і доставка', contacts:'Контакти', information:'Інформація', address:'6 км Овідіопольської дороги, Одеса, Україна', schedule:'Пн–ср 09:00–18:00 · Чт 09:00–17:00 · Пт 10:00–18:00 · Сб 09:00–17:00',
      notFound:'Сторінку не знайдено', back:'На головну', searchPlaceholder:'Пошук за назвою або артикулом', noSearch:'Нічого не знайдено', added:'Товар додано в кошик', saved:'Додано в обране', unsaved:'Видалено з обраного', compared:'Додано до порівняння', uncompared:'Видалено з порівняння',
      heroTitle:'Одяг для всієї родини', heroText:'Жіночий, чоловічий і дитячий одяг від турецьких та українських виробників', heroCta:'Переглянути каталог', deliveryCountry:'по Україні',
      wideChoice:'Широкий вибір', wideChoiceText:'Жіночий, чоловічий і дитячий одяг в одному магазині', sizesLabel:'Доступні розміри', statusLabel:'Статус', favoritesTitle:'Обране', compareTitle:'Порівняння', favoritesEmpty:'В обраному поки немає товарів.', compareEmpty:'У порівнянні поки немає товарів.', loginOff:'Макет-концепт: вхід вимкнено'
    },
    ru: {
      compare:'Сравнение', favorite:'Избранное', login:'Вход', women:'Женщинам', men:'Мужчинам', kids:'Детям',
      womenTitle:'Женская одежда', menTitle:'Мужская одежда', kidsTitle:'Детская одежда', search:'Поиск', cart:'Корзина', menu:'Меню', close:'Закрыть',
      home:'Главная', all:'Все товары', new:'Новинки', hits:'Хиты продаж', sale:'Распродажа', buy:'Купить', available:'В наличии', sku:'Артикул',
      benefits:'Преимущества магазина', aboutStore:'О магазине', aboutText:'«ТриКота Одесса» — женская, мужская и детская одежда от турецких и украинских производителей. Доставка Новой почтой и Укрпочтой.',
      deliveryBenefit:'Доставка', deliveryBenefitText:'Новой почтой и Укрпочтой.', freeDelivery:'Бесплатная доставка', freeDeliveryText:'Для заказов от 10 000 ₴.', exchange:'Обмен и возврат', exchangeText:'В течение 14 дней согласно законодательству Украины.', direct:'Прямые поставки', directText:'От производителей из Турции и Украины.', consult:'Консультация', consultText:'В Telegram, Viber или по телефону.',
      catalog:'Каталог', filters:'Фильтры', category:'Категория', size:'Размер', price:'Цена, ₴', from:'от', to:'до', sort:'Сортировка', popular:'По популярности', low:'Цена: по возрастанию', high:'Цена: по убыванию', newest:'Новинки', reset:'Сбросить', found:'Найдено товаров', empty:'По выбранным фильтрам товаров нет.',
      description:'Описание', delivery:'Доставка и оплата', returns:'Обмен 14 дней', quantity:'Количество', add:'Добавить в корзину', wishlist:'В избранное', similar:'Похожие товары', chooseSize:'Выберите размер', sizeAsk:'Размер уточняйте у менеджера',
      deliveryText:'Доставка Новой почтой или Укрпочтой. Оплата на счёт или карту через Приват24 или monobank. Наложенный платёж Новой почтой — с предоплатой 100–200 грн; Укрпочта — полная оплата.',
      returnsText:'Обмен и возврат в течение 14 дней согласно законодательству Украины.',
      cartTitle:'Корзина', cartEmpty:'Корзина пуста.', total:'Итого', remove:'Удалить', checkout:'Оформить заказ', checkoutOff:'В макете оформление заказа отключено.', continue:'Перейти в каталог',
      about:'О нас', payment:'Оплата и доставка', contacts:'Контакты', information:'Информация', address:'6 км Овидиопольской дороги, Одесса, Украина', schedule:'Пн–ср 09:00–18:00 · Чт 09:00–17:00 · Пт 10:00–18:00 · Сб 09:00–17:00',
      notFound:'Страница не найдена', back:'На главную', searchPlaceholder:'Поиск по названию или артикулу', noSearch:'Ничего не найдено', added:'Товар добавлен в корзину', saved:'Добавлено в избранное', unsaved:'Удалено из избранного', compared:'Добавлено в сравнение', uncompared:'Удалено из сравнения',
      heroTitle:'Одежда для всей семьи', heroText:'Женская, мужская и детская одежда от турецких и украинских производителей', heroCta:'Смотреть каталог', deliveryCountry:'по Украине',
      wideChoice:'Широкий выбор', wideChoiceText:'Женская, мужская и детская одежда в одном магазине', sizesLabel:'Доступные размеры', statusLabel:'Статус', favoritesTitle:'Избранное', compareTitle:'Сравнение', favoritesEmpty:'В избранном пока нет товаров.', compareEmpty:'В сравнении пока нет товаров.', loginOff:'Макет-концепт: вход отключен'
    }
  };
  const t = key => I[state.lang][key] || key;
  const sectionNames = {women:() => t('womenTitle'), men:() => t('menTitle'), kids:() => t('kidsTitle')};
  const subRu = {'Сукні':'Платья','Костюми':'Костюмы','Штани':'Брюки','Кофти':'Кофты','Верхній одяг для жінок':'Верхняя одежда для женщин','Шкільний одяг':'Школьная одежда','Куртки':'Куртки'};
  const subLabel = s => state.lang === 'ru' ? (subRu[s] || s) : s;
  const icon = name => {
    const paths = {
      search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
      cart:'<path d="M3 4h2l2.2 10.5h9.8L20 7H6"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/>',
      heart:'<path d="M20.8 5.8c-1.7-2-4.8-2-6.6-.1L12 8l-2.2-2.3C8 3.8 4.9 3.8 3.2 5.8c-1.6 1.9-1.4 4.8.4 6.5L12 20l8.4-7.7c1.8-1.7 2-4.6.4-6.5Z"/>',
      compare:'<path d="M8 5h12M4 5h.01M4 12h12M20 12h.01M8 19h12M4 19h.01"/>',
      user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.2 3.5-6 8-6s7.2 1.8 8 6"/>',
      menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
      chevron:'<path d="m9 18 6-6-6-6"/>',
      minus:'<path d="M5 12h14"/>', plus:'<path d="M5 12h14M12 5v14"/>',
      trash:'<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/>'
    };
    return `<svg aria-hidden="true" viewBox="0 0 24 24">${paths[name] || ''}</svg>`;
  };
  const disclosure = 'Макет-концепт. Фото, назви та ціни взято з поточного каталогу магазину, оформлення замовлення вимкнене';
  const cartCount = () => state.cart.reduce((sum, item) => sum + item.qty, 0);
  const selectionCount = key => state[key].length;

  function header() {
    const menu = ['women','men','kids'].map(section => {
      const subs = [...new Set(products.filter(p => p.section === section).map(p => p.subcategory))];
      return `<li class="nav-item"><a class="nav-link" href="#/catalog/${section}">${t(section)}</a><div class="mega"><strong>${sectionNames[section]()}</strong>${subs.map(s => `<a href="#/catalog/${section}?sub=${encodeURIComponent(s)}">${esc(subLabel(s))}</a>`).join('')}<a class="mega-all" href="#/catalog/${section}">${t('all')} ${icon('chevron')}</a></div></li>`;
    }).join('');
    return `<div class="preview-strip">${disclosure}</div>
      <div class="topbar"><div class="container topbar-inner"><button class="text-button" data-lang>${state.lang === 'uk' ? 'UA' : 'RU'}</button><span></span><a href="#/compare">${t('compare')} <b>${selectionCount('compare')}</b></a><a href="#/favorites">${t('favorite')} <b>${selectionCount('favorites')}</b></a><button class="text-button" data-login>${t('login')}</button></div></div>
      <header class="main-header"><div class="container header-inner">
        <button class="icon-button burger" data-menu aria-label="${t('menu')}" aria-expanded="false">${icon('menu')}</button>
        <a class="logo" href="#/" aria-label="ТриКота Одеса"><img src="logo.png" alt="ТриКота Одеса"></a>
        <nav class="desktop-nav" aria-label="${t('catalog')}"><ul>${menu}</ul></nav>
        <div class="header-actions"><button class="icon-button" data-search aria-label="${t('search')}">${icon('search')}</button><a class="icon-button cart-link" href="#/cart" aria-label="${t('cart')}">${icon('cart')}<span>${cartCount()}</span></a></div>
      </div><div class="search-panel" hidden><div class="container"><label><span>${t('search')}</span><input id="search-input" type="search" placeholder="${t('searchPlaceholder')}" autocomplete="off"></label><button class="icon-button" data-search-close aria-label="${t('close')}">×</button><div id="search-results"></div></div></div>
      <nav class="mobile-nav" hidden>${['women','men','kids'].map(section => `<details><summary>${t(section)}</summary>${[...new Set(products.filter(p=>p.section===section).map(p=>p.subcategory))].map(s=>`<a href="#/catalog/${section}?sub=${encodeURIComponent(s)}">${esc(subLabel(s))}</a>`).join('')}<a href="#/catalog/${section}">${t('all')}</a></details>`).join('')}<a href="#/favorites">${t('favorite')} (${selectionCount('favorites')})</a><a href="#/compare">${t('compare')} (${selectionCount('compare')})</a><a href="#/about">${t('about')}</a><a href="#/delivery">${t('payment')}</a><a href="#/contacts">${t('contacts')}</a></nav></header><dialog class="proto-dialog" id="login-dialog"><button class="icon-button dialog-close" data-login-close aria-label="${t('close')}">×</button><p>${t('loginOff')}</p></dialog>`;
  }

  function footer() {
    return `<footer><div class="container footer-grid"><div><img class="footer-logo" src="logo.png" alt="ТриКота Одеса"><p>${t('aboutText')}</p></div><div><h3>${t('catalog')}</h3><a href="#/catalog/women">${t('womenTitle')}</a><a href="#/catalog/men">${t('menTitle')}</a><a href="#/catalog/kids">${t('kidsTitle')}</a></div><div><h3>${t('information')}</h3><a href="#/about">${t('about')}</a><a href="#/delivery">${t('payment')}</a><a href="#/returns">${t('returns')}</a><a href="#/contacts">${t('contacts')}</a></div><div><h3>${t('contacts')}</h3><a href="tel:+380936802536">093-680-25-36</a><a href="tel:+380661261891">066-126-18-91</a><a href="mailto:Limeonoff@gmail.com">Limeonoff@gmail.com</a></div></div><div class="footer-disclosure">${disclosure}</div></footer>`;
  }

  function renderShell() {
    $('#shell').innerHTML = header();
    document.documentElement.lang = state.lang;
    bindHeader();
  }

  function crumbs(items) {
    return `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/">${t('home')}</a>${items.map((item,i) => `<span>/</span>${i === items.length - 1 ? `<span aria-current="page">${esc(item.label)}</span>` : `<a href="${item.href}">${esc(item.label)}</a>`}`).join('')}</nav>`;
  }

  function card(product, badge = '') {
    const label = badge || (product.src === 'new' ? t('new').slice(0,-1) : product.src === 'sale' ? t('sale') : '');
    return `<article class="product-card" data-product="${product.id}"><a class="product-photo" href="#/product/${product.id}"><img src="${product.images[0]}" alt="${esc(product.name)}">${label ? `<span class="sticker">${esc(label)}</span>` : ''}</a><div class="card-tools"><button class="icon-button ${state.favorites.includes(product.id)?'active':''}" data-wish="${product.id}" aria-label="${t('wishlist')}" aria-pressed="${state.favorites.includes(product.id)}">${icon('heart')}</button><button class="icon-button ${state.compare.includes(product.id)?'active':''}" data-compare="${product.id}" aria-label="${t('compare')}" aria-pressed="${state.compare.includes(product.id)}">${icon('compare')}</button></div><div class="product-meta"><a class="product-name" href="#/product/${product.id}">${esc(product.name)}</a><span class="product-sku">${t('sku')}: ${esc(product.sku)}</span><strong class="product-price">${money(product.price)}</strong><span class="stock">● ${t('available')}</span><a class="buy-button" href="#/product/${product.id}">${t('buy')}</a></div></article>`;
  }

  function shelf(title, items, badge, target) {
    const id = `shelf-${title.replace(/\W/g,'')}`;
    return `<section class="section container shelf"><div class="section-head"><h2>${title}</h2><a href="${target}">${t('all')} ${icon('chevron')}</a></div><div class="slider-wrap"><button class="slider-arrow prev" data-slide="${id}" data-dir="-1" aria-label="Назад">‹</button><div class="product-slider" id="${id}">${items.map(p => card(p, badge)).join('')}</div><button class="slider-arrow next" data-slide="${id}" data-dir="1" aria-label="Далі">›</button></div></section>`;
  }

  function home() {
    const lang = state.lang === 'uk' ? 'uk' : 'ru';
    const newItems = products.filter(p => p.src === 'new').slice(0,10);
    const hits = ['p13','p17','p18','p26','p27','p32','p34','p36','p38'].map(id => products.find(p=>p.id===id)).filter(Boolean);
    const sale = products.filter(p => p.src === 'sale');
    const benefits = [
      ['benefit-1-free-delivery.png','freeDelivery','freeDeliveryText'],
      ['benefit-2-wide-choice.png','wideChoice','wideChoiceText'],
      ['benefit-3-direct-supply.png','direct','directText'],
      ['benefit-4-consultation.png','consult','consultText'],
      ['benefit-5-exchange.png','exchange','exchangeText']
    ];
    return `<section class="hero container"><div class="hero-slide"><div class="hero-copy"><h1>${t('heroTitle')}</h1><p>${t('heroText')}</p><a class="primary-button" href="#/catalog/women">${t('heroCta')}</a></div><div class="hero-art" aria-hidden="true"><img src="hero-${lang}.png?v=b10" alt=""></div></div></section>
      <section class="section container promo-grid">${['women','men','kids'].map(s=>`<a href="#/catalog/${s}"><img src="cat2-${s}-${lang}-960.png?v=b3" alt="${sectionNames[s]()}" loading="eager"></a>`).join('')}<a class="delivery-banner" href="#/delivery"><span class="delivery-copy"><strong>${t('freeDelivery')}<br>${state.lang==='uk'?'від':'от'} 10 000 ₴</strong><span>${t('deliveryBenefitText').replace(/\.$/,'')}<br>${t('deliveryCountry')}</span></span><span class="delivery-art" aria-hidden="true"><img src="delivery-${lang}.png?v=b10" alt=""></span></a></section>
      ${shelf(t('new'),newItems,t('new').slice(0,-1),'#/catalog/women')}
      ${shelf(t('hits'),hits,state.lang === 'uk' ? 'Хіт' : 'Хит','#/catalog/women')}
      ${shelf(t('sale'),sale,t('sale'),'#/catalog/women?sub=sale')}
      <section class="section benefits"><div class="container"><h2>${t('benefits')}</h2><div class="benefit-grid">${benefits.map(([img,title,text])=>`<article><img src="${img}" alt=""><div><h3>${t(title)}</h3><p>${t(text)}</p></div></article>`).join('')}</div></div></section>
      <section class="section container about-block"><div><h2>${t('aboutStore')}</h2><p>${t('aboutText')}</p><a class="outline-button" href="#/about">${t('about')}</a></div><div class="about-facts"><p>${t('directText')}</p><p>${t('deliveryBenefitText')}</p><p>${t('exchangeText')}</p></div></section>${footer()}`;
  }

  function parseRoute() {
    const raw = location.hash.slice(1) || '/';
    const [path, query=''] = raw.split('?');
    return {path, params:new URLSearchParams(query)};
  }

  function catalog(section, params) {
    if (state.section !== section) {
      state.section = section;
      state.page = 1;
      state.filters = {subcategory: [], size: '', min: '', max: '', sort: 'popular'};
    }
    const passedSub = params.get('sub');
    if (passedSub && passedSub !== 'sale' && !state.filters.subcategory.includes(passedSub)) state.filters.subcategory = [passedSub];
    let items = products.filter(p => p.section === section);
    const allSubs = [...new Set(items.map(p=>p.subcategory))];
    const allSizes = [...new Set(items.flatMap(p=>p.sizes))].sort((a,b)=>+a-+b);
    if (passedSub === 'sale') items = items.filter(p => p.src === 'sale');
    if (state.filters.subcategory.length) items = items.filter(p => state.filters.subcategory.includes(p.subcategory));
    if (state.filters.size) items = items.filter(p => p.sizes.includes(state.filters.size));
    if (state.filters.min !== '') items = items.filter(p => p.price >= +state.filters.min);
    if (state.filters.max !== '') items = items.filter(p => p.price <= +state.filters.max);
    if (state.filters.sort === 'low') items.sort((a,b)=>a.price-b.price);
    if (state.filters.sort === 'high') items.sort((a,b)=>b.price-a.price);
    if (state.filters.sort === 'new') items.sort((a,b)=>(b.src==='new')-(a.src==='new'));
    const pages = Math.max(1, Math.ceil(items.length / 12));
    state.page = Math.min(state.page, pages);
    const visible = items.slice((state.page-1)*12,state.page*12);
    const filterContent = `<div class="filter-group"><strong>${t('category')}</strong>${allSubs.map(s=>`<label><input type="checkbox" data-sub="${esc(s)}" ${state.filters.subcategory.includes(s)?'checked':''}> ${esc(subLabel(s))}</label>`).join('')}</div><div class="filter-group"><label for="size-filter"><strong>${t('size')}</strong></label><select id="size-filter" data-filter="size"><option value="">${t('all')}</option>${allSizes.map(s=>`<option ${state.filters.size===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="filter-group"><strong>${t('price')}</strong><div class="price-range"><input type="number" min="0" data-filter="min" placeholder="${t('from')}" value="${state.filters.min}"><input type="number" min="0" data-filter="max" placeholder="${t('to')}" value="${state.filters.max}"></div></div><button class="link-button" data-reset>${t('reset')}</button>`;
    return `<div class="container page">${crumbs([{label:sectionNames[section]()}])}<div class="catalog-title"><div><h1>${sectionNames[section]()}</h1><p>${t('found')}: <strong>${items.length}</strong></p></div><label>${t('sort')}<select data-filter="sort"><option value="popular">${t('popular')}</option><option value="low" ${state.filters.sort==='low'?'selected':''}>${t('low')}</option><option value="high" ${state.filters.sort==='high'?'selected':''}>${t('high')}</option><option value="new" ${state.filters.sort==='new'?'selected':''}>${t('newest')}</option></select></label></div><div class="catalog-layout"><aside class="filters"><details open><summary>${t('filters')}</summary>${filterContent}</details></aside><section><div class="catalog-grid">${visible.length?visible.map(p=>card(p)).join(''):`<div class="empty"><h2>${t('empty')}</h2><button class="outline-button" data-reset>${t('reset')}</button></div>`}</div>${pages>1?`<nav class="pagination" aria-label="Pagination">${Array.from({length:pages},(_,i)=>`<button data-page="${i+1}" class="${state.page===i+1?'active':''}">${i+1}</button>`).join('')}</nav>`:''}</section></div></div>${footer()}`;
  }

  function productPage(id) {
    const product = products.find(p=>p.id===id);
    if (!product) return notFound();
    state.gallery = Math.min(state.gallery, product.images.length-1);
    const similar = products.filter(p=>p.section===product.section && p.id!==id).slice(0,8);
    return `<div class="container page product-page">${crumbs([{label:sectionNames[product.section](),href:`#/catalog/${product.section}`},{label:product.name}])}<div class="product-layout"><div class="gallery"><div class="gallery-main"><img src="${product.images[state.gallery]}" alt="${esc(product.name)}"></div><div class="thumbs">${product.images.map((img,i)=>`<button data-gallery="${i}" class="${i===state.gallery?'active':''}"><img src="${img}" alt="${esc(product.name)} — ${i+1}"></button>`).join('')}</div></div><section class="buybox"><h1>${esc(product.name)}</h1><p class="product-sku">${t('sku')}: ${esc(product.sku)}</p><strong class="pdp-price">${money(product.price)}</strong><p class="stock">● ${t('available')}</p>${product.sizes.length?`<fieldset><legend>${t('chooseSize')}</legend><div class="size-options">${product.sizes.map(s=>`<button data-size="${s}" class="${state.size===s?'active':''}">${s}</button>`).join('')}</div><p class="option-error" aria-live="polite"></p></fieldset>`:`<p class="size-note">${t('sizeAsk')}</p>`}<label class="qty-label">${t('quantity')}<span class="qty"><button data-qty="-1" aria-label="-">${icon('minus')}</button><output>${state.qty}</output><button data-qty="1" aria-label="+">${icon('plus')}</button></span></label><div class="buy-actions"><button class="primary-button" data-add="${product.id}">${t('add')}</button><button class="outline-button ${state.favorites.includes(product.id)?'active':''}" data-wish="${product.id}" aria-pressed="${state.favorites.includes(product.id)}">${icon('heart')} ${t('wishlist')}</button></div><div class="buy-proof"><span>${t('deliveryBenefitText')}</span><span>${t('exchangeText')}</span></div></section></div><div class="tabs"><details open><summary>${t('description')}</summary><div><dl class="product-facts"><div><dt>${t('sku')}</dt><dd>${esc(product.sku)}</dd></div><div><dt>${t('sizesLabel')}</dt><dd>${product.sizes.length?product.sizes.map(esc).join(', '):t('sizeAsk')}</dd></div><div><dt>${t('statusLabel')}</dt><dd class="stock">● ${t('available')}</dd></div></dl></div></details><details><summary>${t('delivery')}</summary><div><p>${t('deliveryText')}</p></div></details><details><summary>${t('returns')}</summary><div><p>${t('returnsText')}</p></div></details></div></div>${shelf(t('similar'),similar,'',`#/catalog/${product.section}`)}<div class="mobile-buy"><strong>${money(product.price)}</strong><button class="primary-button" data-add="${product.id}">${t('buy')}</button></div>${footer()}`;
  }

  function cartPage() {
    const entries = state.cart.map((item,index)=>({item,index,product:products.find(p=>p.id===item.id)})).filter(x=>x.product);
    const total = entries.reduce((sum,x)=>sum+x.product.price*x.item.qty,0);
    return `<div class="container page narrow">${crumbs([{label:t('cartTitle')}])}<h1>${t('cartTitle')}</h1>${entries.length?`<div class="cart-list">${entries.map(({item,index,product})=>`<article class="cart-item"><img src="${product.images[0]}" alt="${esc(product.name)}"><div><a href="#/product/${product.id}">${esc(product.name)}</a><span>${t('sku')}: ${esc(product.sku)}${item.size?` · ${t('size')}: ${item.size}`:''}</span></div><div class="qty"><button data-cart-qty="-1" data-index="${index}">${icon('minus')}</button><output>${item.qty}</output><button data-cart-qty="1" data-index="${index}">${icon('plus')}</button></div><strong>${money(product.price*item.qty)}</strong><button class="icon-button" data-remove="${index}" aria-label="${t('remove')}">${icon('trash')}</button></article>`).join('')}</div><div class="cart-total"><span>${t('total')}</span><strong>${money(total)}</strong><button class="primary-button" data-checkout>${t('checkout')}</button><p id="checkout-note" hidden>${t('checkoutOff')}</p></div>`:`<div class="empty"><h2>${t('cartEmpty')}</h2><a class="primary-button" href="#/catalog/women">${t('continue')}</a></div>`}</div>${footer()}`;
  }

  function selectionPage(type) {
    const items = state[type].map(id=>products.find(p=>p.id===id)).filter(Boolean);
    const title = type === 'favorites' ? t('favoritesTitle') : t('compareTitle');
    const emptyText = type === 'favorites' ? t('favoritesEmpty') : t('compareEmpty');
    return `<div class="container page selection-page">${crumbs([{label:title}])}<h1>${title}</h1>${items.length?`<div class="catalog-grid">${items.map(p=>card(p)).join('')}</div>`:`<div class="empty"><h2>${emptyText}</h2><a class="primary-button" href="#/catalog/women">${t('continue')}</a></div>`}</div>${footer()}`;
  }

  function infoPage(type) {
    const data = {
      about:[t('about'),state.lang === 'uk' ? '«ТриКота Одеса» — жіночий, чоловічий і дитячий одяг від турецьких та українських виробників.' : '«ТриКота Одесса» — женская, мужская и детская одежда от турецких и украинских производителей.',t('directText')],
      delivery:[t('payment'),t('deliveryText'),t('freeDeliveryText')],
      returns:[t('returns'),t('returnsText'),state.lang === 'uk' ? 'Щоб уточнити умови для конкретного товару, зверніться до менеджера.' : 'Чтобы уточнить условия для конкретного товара, обратитесь к менеджеру.'],
      contacts:[t('contacts'),t('address'),`${t('schedule')}\n093-680-25-36 · 066-126-18-91\nTelegram: @TrikotaOdessa\nE-mail: Limeonoff@gmail.com`]
    }[type];
    return `<div class="container page info-page">${crumbs([{label:data[0]}])}<h1>${data[0]}</h1><div class="info-card"><p>${data[1]}</p><p>${data[2].replace(/\n/g,'<br>')}</p>${type==='contacts'?'<div class="contact-links"><a href="tel:+380936802536">093-680-25-36</a><a href="https://t.me/TrikotaOdessa">Telegram</a><a href="mailto:Limeonoff@gmail.com">E-mail</a></div>':''}</div></div>${footer()}`;
  }

  function notFound() {
    return `<div class="container page not-found"><span>404</span><h1>${t('notFound')}</h1><a class="primary-button" href="#/">${t('back')}</a></div>${footer()}`;
  }

  function saveCart() {
    localStorage.setItem('tk-cart-real', JSON.stringify(state.cart));
    renderShell();
  }
  function toggleSelection(type, id) {
    const list = state[type];
    const index = list.indexOf(id);
    const added = index === -1;
    if (added) list.push(id); else list.splice(index, 1);
    localStorage.setItem(type === 'favorites' ? 'tk-favorites' : 'tk-compare', JSON.stringify(list));
    renderShell();
    renderMain();
    toast(t(type === 'favorites' ? (added?'saved':'unsaved') : (added?'compared':'uncompared')));
  }
  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(()=>node.classList.remove('show'),2200);
  }

  function bindHeader() {
    $('[data-lang]')?.addEventListener('click', () => {state.lang = state.lang === 'uk' ? 'ru' : 'uk';localStorage.setItem('tk-lang',state.lang);render();});
    $('[data-menu]')?.addEventListener('click', e => {const nav=$('.mobile-nav');const open=nav.hidden;nav.hidden=!open;e.currentTarget.setAttribute('aria-expanded',String(open));});
    $('[data-search]')?.addEventListener('click', () => {const panel=$('.search-panel');panel.hidden=false;setTimeout(()=>$('#search-input')?.focus(),0);});
    $('[data-search-close]')?.addEventListener('click', () => {$('.search-panel').hidden=true;});
    $('#search-input')?.addEventListener('input', e => {const q=e.target.value.trim().toLowerCase();const result=products.filter(p=>p.name.toLowerCase().includes(q)||p.sku.toLowerCase().includes(q)).slice(0,6);$('#search-results').innerHTML=q?(result.length?result.map(p=>`<a href="#/product/${p.id}"><img src="${p.images[0]}" alt=""><span>${esc(p.name)}</span><strong>${money(p.price)}</strong></a>`).join(''):`<p>${t('noSearch')}</p>`):'';});
    $('[data-login]')?.addEventListener('click',()=>$('#login-dialog')?.showModal());
    $('[data-login-close]')?.addEventListener('click',()=>$('#login-dialog')?.close());
  }

  function bindDynamic() {
    $$('[data-slide]').forEach(button=>button.addEventListener('click',()=>{const rail=document.getElementById(button.dataset.slide);rail.scrollBy({left:+button.dataset.dir*rail.clientWidth*.82,behavior:'smooth'});}));
    $$('[data-wish]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();toggleSelection('favorites',button.dataset.wish);}));
    $$('[data-compare]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();toggleSelection('compare',button.dataset.compare);}));
    $$('[data-sub]').forEach(input=>input.addEventListener('change',()=>{state.filters.subcategory=$$('[data-sub]:checked').map(x=>x.dataset.sub);state.page=1;renderMain();}));
    $$('[data-filter]').forEach(input=>input.addEventListener('change',()=>{state.filters[input.dataset.filter]=input.value;state.page=1;renderMain();}));
    $$('[data-filter="min"],[data-filter="max"]').forEach(input=>input.addEventListener('input',()=>{clearTimeout(input._timer);input._timer=setTimeout(()=>{state.filters[input.dataset.filter]=input.value;state.page=1;renderMain();},350);}));
    $$('[data-reset]').forEach(button=>button.addEventListener('click',()=>{state.filters={subcategory:[],size:'',min:'',max:'',sort:'popular'};state.page=1;renderMain();}));
    $$('[data-page]').forEach(button=>button.addEventListener('click',()=>{state.page=+button.dataset.page;renderMain();window.scrollTo({top:180,behavior:'smooth'});}));
    $$('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{state.gallery=+button.dataset.gallery;renderMain();}));
    $$('[data-size]').forEach(button=>button.addEventListener('click',()=>{state.size=button.dataset.size;$$('[data-size]').forEach(b=>b.classList.toggle('active',b===button));$('.option-error').textContent='';}));
    $$('[data-qty]').forEach(button=>button.addEventListener('click',()=>{state.qty=Math.max(1,state.qty + +button.dataset.qty);$$('.qty output').forEach(o=>o.textContent=state.qty);}));
    $$('[data-add]').forEach(button=>button.addEventListener('click',()=>{const product=products.find(p=>p.id===button.dataset.add);if(product.sizes.length&&!state.size){const error=$('.option-error');if(error)error.textContent=t('chooseSize');return;}const same=state.cart.find(x=>x.id===product.id&&x.size===state.size);if(same)same.qty+=state.qty;else state.cart.push({id:product.id,size:state.size,qty:state.qty});saveCart();toast(t('added'));}));
    $$('[data-cart-qty]').forEach(button=>button.addEventListener('click',()=>{const item=state.cart[+button.dataset.index];item.qty=Math.max(1,item.qty + +button.dataset.cartQty);saveCart();renderMain();}));
    $$('[data-remove]').forEach(button=>button.addEventListener('click',()=>{state.cart.splice(+button.dataset.remove,1);saveCart();renderMain();}));
    $('[data-checkout]')?.addEventListener('click',()=>{$('#checkout-note').hidden=false;toast(t('checkoutOff'));});
  }

  function renderMain() {
    const {path,params}=parseRoute();
    let html;
    if(path==='/') html=home();
    else if(/^\/catalog\/(women|men|kids)$/.test(path)) html=catalog(path.split('/').pop(),params);
    else if(path.startsWith('/product/')) html=productPage(path.split('/').pop());
    else if(path==='/cart') html=cartPage();
    else if(path==='/favorites') html=selectionPage('favorites');
    else if(path==='/compare') html=selectionPage('compare');
    else if(['/about','/delivery','/returns','/contacts'].includes(path)) html=infoPage(path.slice(1));
    else html=notFound();
    $('#app').innerHTML=html;
    bindDynamic();
  }
  function render() {clearTimeout(toast.timer);$('#toast')?.classList.remove('show');renderShell();renderMain();}
  function resetRouteScroll() {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0,0);
    requestAnimationFrame(()=>{root.style.scrollBehavior=previous;});
  }
  window.addEventListener('hashchange',()=>{state.gallery=0;state.size='';state.qty=1;render();resetRouteScroll();});
  render();
})();
