// TG-отправка отключена (plpo) — функциональность пока не нужна.
// Раньше здесь создавался бот с polling: true, который из РФ не достукивается
// до api.telegram.org. Оставлен no-op, чтобы не трогать места вызовов.
// Для возврата раскомментировать код ниже.
// const TelegramBot = require('node-telegram-bot-api');

// const token = process.env.TELEGRAM_BOT_API_TOKEN
// const chat_id = process.env.TELEGRAM_CHAT_ID

// let bot;

// if (process.env.NODE_ENV == 'production') {
//     bot = new TelegramBot(token, { polling: true })
// }

// // экспортирую объект с пустыми функциями, если если мод development
// module.exports = process.env.NODE_ENV == 'production' ? {
//     async sendPost(poster) {
//         return
//         try {
//             await bot.sendPhoto(
//                 chat_id,
//                 poster.image,
//                 {
//                     caption: `<a href="${process.env.CLIENT_URL + '/post?_id=' + poster._id}">${poster.eventType.join(' | ')}   "${poster.title}" </a>`, parse_mode: 'HTML'
//                 }
//             )
//         } catch (error) {
//             console.error(error)
//         }
//     }
// } : { async sendPost(poster) { return } }

// No-op заглушка: отправка в Telegram отключена.
module.exports = { async sendPost(poster) { return } }