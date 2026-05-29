const express = require('express')
const app = express()
app.listen(8080, () => {
  console.log('succeed running')
})
app.get('/', function (req, res) {
  throw new Error('服务器内部错误')  //抛出异常 定义err.message
  res.send('成功')   //没有定义错误中间件则无法处理
})

app.use((err, req, res, next) => {
  console.log('错误！' + err.message)
  res.send(err.message)
  //响应错误信息
})
