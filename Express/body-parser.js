const express = require('express')
const parser = require('body-parser') //导入
const bodyParser = require('body-parser')
const app = express()
app.use(parser.urlencoded({ extended: false }))
//注册
app.listen(8080, () => {
  console.log('succeed running')
})
app.post('/user', (req, res) => {
  console.log(req.body)
  res.send('ok')
})