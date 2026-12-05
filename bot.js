const mineflayer = require('mineflayer')
const http = require('http')

// Веб-сервер нужен, чтобы Render видел, что приложение работает
http.createServer((req, res) => {
  res.write('Bot is running')
  res.end()
}).listen(process.env.PORT || 3000)

function createBot() {
  const bot = mineflayer.createBot({
  host: 'WildCavern72.minefort.com',
  username: 'Bot_Surrender',
  version: '1.21.4',
  auth: 'offline'
})

  

  bot.on('spawn', () => {
    console.log('Бот успешно зашел на сервер!')
  })

  bot.on('kicked', (reason) => console.log('Кикнули:', reason))
  bot.on('error', (err) => console.log('Ошибка:', err))
  
  // Автоперезаход при отключении
  bot.on('end', () => {
    console.log('Переподключение через 5 секунд...')
    setTimeout(createBot, 5000)
  })
}

createBot()
