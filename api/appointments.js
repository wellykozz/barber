// Серверная функция для заявок (Vercel). Файл лежит в папке api/ — Vercel подхватит его сам.
// Заявки отправляются в Telegram, если заданы переменные окружения TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
// Без них заявка просто пишется в журнал Vercel (Logs), сайт работает.

const escapeHtml = (v) => String(v).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Метод не поддерживается' });
  }

  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
  const service = typeof body.service === 'string' && body.service ? body.service.slice(0, 100) : 'Консультация';
  const date = typeof body.date === 'string' ? body.date : '';

  if (name.length < 2 || name.length > 80) return res.status(400).json({ message: 'Укажите имя' });
  if (phone.length !== 12 || !phone.startsWith('375')) {
    return res.status(400).json({ message: 'Некорректный телефон' });
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ message: 'Некорректная дата' });
  const time = typeof body.time === 'string' ? body.time : '';
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return res.status(400).json({ message: 'Некорректное время' });

  const rawTg = typeof body.telegram === 'string' ? body.telegram.trim().replace(/^@/, '') : '';
  if (rawTg && !/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(rawTg)) {
    return res.status(400).json({ message: 'Некорректный username Telegram' });
  }
  const tgLabel = rawTg ? `@${rawTg}` : 'не указан';

  const dateLabel = date ? date.split('-').reverse().join('.') : 'не указана';
  const text = [
    '🪒 <b>Новая заявка</b>',
    '',
    `• Имя: ${escapeHtml(name)}`,
    `• Телефон: +${phone}`,
    `• Услуга: ${escapeHtml(service)}`,
    `• Дата: ${dateLabel}`,
    `• Время: ${time || 'не указано'}`,
    `• Telegram: ${tgLabel}`,
  ].join('\n');

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (token && chatId) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
      });
      if (!r.ok) throw new Error(`Telegram ${r.status}`);
    } catch (err) {
      console.error('Не удалось отправить в Telegram:', err);
      return res.status(502).json({ message: 'Не удалось передать заявку. Попробуйте позже.' });
    }
  } else {
    console.log('Заявка (Telegram не настроен):', text);
  }

  return res.status(201).json({ ok: true });
};
