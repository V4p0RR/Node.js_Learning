const express = require('express')
const path = require('path')
const app = express()
app.listen(8080, () => {
  console.log('express succeed running at http://127.0.0.1:8080')
})
app.use(express.static(path.join(__dirname, 'static')))