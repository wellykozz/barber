/* ==========================================================
   ВСЁ СОДЕРЖИМОЕ САЙТА — редактируйте только этот файл.
   После сохранения обновите страницу (Ctrl+F5).
   ========================================================== */

const SITE = {
  address: 'Брест, набережная Франциска Скорины, 8/1',
  // Ссылка на карточку салона в Яндекс Картах (открывается по кнопке)
  yandexUrl: 'https://yandex.by/maps/org/orobejko/83564849336/?ll=23.700797%2C52.084106&z=18.2',
  hours: [
    ['Понедельник — суббота', '09:00 — 21:00'],
    ['Воскресенье', '10:00 — 18:00'],
  ],
  phone: '+7 (495) 000-00-00',
  email: 'info@barber.example',
};

// Услуги: name — название, tags — метки, price — цена, desc — описание (в списке не показывается)
const SERVICES = [
  { name: 'Стрижка', tags: [], price: '45 BYN' },
  { name: 'Стрижка бороды', tags: [], price: '20 BYN' },
  { name: 'Камуфляж бороды', tags: [], price: '15 BYN' },
  { name: 'Био завивка', tags: [], price: '150 BYN' },
  { name: 'Окрашивание волос', tags: [], price: 'от 85 BYN' },
];

// Цены (белорусские рубли). title — название, amount — цена
const PRICING = [
  { title: 'Обычная стрижка', amount: '45 BYN' },
  { title: 'Оформление бороды', amount: '20 BYN' },
  { title: 'Камуфляж бороды', amount: '15 BYN' },
  { title: 'Биозавивка', amount: '150 BYN' },
  { title: 'Камуфляж седины', amount: 'от 35 BYN', mobileOnly: true },
  { title: 'Окрашивание волос', amount: 'от 85 BYN' },
];

// Статистика на странице «О нас» (демонстрационные цифры)
// Работы: image — путь к фото (например 'images/works/1.jpg'), пока пусто — показывается заглушка.
// comment — короткий отзыв клиента, name — имя клиента.
const WORKS = [
  { image: "images/works/work1.webp", name: "", comment: "Хожу больше года, до этого сменил большое количество специалистов и не мог найти золотой стандарт мастерства и комфорта. Именно в нем это и проявляется. Специалист, который слышит пожелания клиента и не боиться советовать что-то новое, чтобы сделать стрижку еще лучше, чем планировал. Приятный собеседник, час пролетает не глядя в комфортной и дружеской обстановке. Советую хоть раз посетить и узнать мастера в деле" },
  { image: "images/works/work2.webp", name: "", comment: "Заглянул в Orobejko и в полном восторге! Атмосфера крутая, а мастер Ванёк просто топ — стрижка вышла на все 100%. Поговорили о всяком, время пролетело незаметно. Цены нормальные, так что рекомендую всем, кто ищет классный стайл! Вернусь обязательно!" },
  { image: "images/works/work3.webp", name: "", comment: "Лучший барбер в городе. Стригусь у него уже много лет. Также сын ходит к нему. Найти хорошего барбера - это как найти хорошую жену, даже сложнее. Поэтому, если вы в поиске отличного мастера, смело можете обращаться к Ване! Человек знает свое дело!!! Настоятельно рекомендую!!!" },
];

// Звёздные гости: фото из инстаграма. image — путь к фото, comment пустой — подписи нет
const STARS = [
  { image: 'images/stars/star1.jpg',name: "", comment: "fdghd" },
  { image: 'images/stars/star2.jpg' },
  { image: 'images/stars/star3.jpg' },
];

/* ===================== ДАЛЕЕ НИЧЕГО МЕНЯТЬ НЕ НУЖНО ===================== */

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

$('#service-list').innerHTML = SERVICES.map((s, i) => `
  <li>
    <span class="num">${String(i + 1).padStart(2, '0')}</span>
    <div class="tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div>
      <span class="name">${esc(s.name)}</span>
      ${s.price ? `<span class="price">${esc(s.price)}</span>` : ''}
    </div>
  </li>`).join('');

$('#works-list').innerHTML = WORKS.map((w) => `
  <figure class="work">
    ${w.image
      ? `<img src="${esc(w.image)}" alt="Работа мастера" loading="lazy" />`
      : '<div class="work-placeholder">Фото работы</div>'}
    <figcaption>
      <p class="work-comment">«${esc(w.comment)}»</p>
      ${w.name ? `<span class="work-name">${esc(w.name)}</span>` : ''}
    </figcaption>
  </figure>`).join('');

$('#stars-list').innerHTML = STARS.map((w) => `
  <figure class="work">
    <img src="${esc(w.image)}" alt="Гость барбершопа" loading="lazy" />
  </figure>`).join('');

$('#pricing-cards').innerHTML = PRICING.map((p) => `
  <article class="price-item${p.mobileOnly ? ' mobile-only' : ''}">
    <h3>${esc(p.title)}</h3>
    <div class="amount">${esc(p.amount)}</div>
  </article>`).join('');

$('#map-link').href = SITE.yandexUrl;
$('#map-link').innerHTML = `Открыть в Яндекс Картах <span class="arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span>`;

$('#service-select').innerHTML =
  '<option value="">Нужна консультация</option>' +
  SERVICES.map((s) => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join('');

// Варианты времени для записи: с 09:00 до 19:30, шаг 30 минут (работаем до 20:00)
const TIME_SLOTS = [];
for (let m = 9 * 60; m <= 19 * 60 + 30; m += 30) {
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  TIME_SLOTS.push(`${hh}:${mm}`);
}
$('#time-select').innerHTML =
  '<option value="">Любое время</option>' +
  TIME_SLOTS.map((t) => `<option value="${t}">${t}</option>`).join('');

// Локальное время в шапке hero
const updateTime = () => {
  const t = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Minsk' }).format(new Date());
  $('#local-time').textContent = `${t} БРЕСТ`;
};
updateTime();
setInterval(updateTime, 30000);

// Форма записи
const form = $('#booking');

// Автоформат телефона: при вводе сам ставит «+», скобки и дефисы
const phoneInput = form.querySelector('input[name="phone"]');
const formatPhone = (raw) => {
  const d = raw.replace(/\D/g, '').slice(0, 12);
  if (!d) return '';
  let out = '+' + d.slice(0, 3);
  if (d.length > 3) out += ' (' + d.slice(3, 5);
  if (d.length >= 5) out += ')';
  if (d.length > 5) out += ' ' + d.slice(5, 8);
  if (d.length > 8) out += '-' + d.slice(8, 10);
  if (d.length > 10) out += '-' + d.slice(10, 12);
  return out;
};
phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

// Telegram: символ «@» ставится сам при вводе
const telegramInput = form.querySelector('input[name="telegram"]');
telegramInput.addEventListener('input', () => {
  const name = telegramInput.value.replace(/^@+/, '').trim();
  telegramInput.value = name ? '@' + name : '';
});
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const errorEl = $('#form-error');
  const btn = $('#submit-btn');
  errorEl.textContent = '';

  const data = Object.fromEntries(new FormData(form));
  const name = (data.name || '').trim();
  const digits = (data.phone || '').replace(/\D/g, '');

  if (name.length < 2) return (errorEl.textContent = 'Укажите имя — не меньше двух букв');
  if (digits.length !== 12 || !digits.startsWith('375')) return (errorEl.textContent = 'Введите телефон в формате +375 (29) 123-45-67');
  if (!data.consent) return (errorEl.textContent = 'Подтвердите согласие, чтобы оставить заявку');

  btn.disabled = true;
  btn.firstChild.textContent = 'Отправляем… ';
  try {
    const res = await fetch('api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone: `+${digits}`,
        service: data.service || 'Консультация',
        date: data.date || '',
        time: data.time || '',
        telegram: (data.telegram || '').trim(),
      }),
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || 'Ошибка сервера');
    form.reset();
    $('#form-done').hidden = false;
  } catch (err) {
    errorEl.textContent = `Не удалось отправить заявку. ${err.message}`;
  } finally {
    btn.disabled = false;
    btn.firstChild.textContent = 'Оставить заявку ';
  }
});
