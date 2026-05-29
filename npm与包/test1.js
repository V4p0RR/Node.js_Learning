const time = require('./oldGetTime')//引入

const dt = new Date()
console.log(dt)

const date = time.dateFormat(dt)
console.log(date)