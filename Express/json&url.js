const express = require('express')
const app = express()
app.listen(8080, () => {
  console.log('succeed running ')
})

app.use(express.json()) //解析表单中json格式的数据
//除了错误级别的中间件，其他的需要在路由前面配置
app.use(express.urlencoded({ extended: false }))
//解析url-encoded类型
app.post('/user', (req, res) => {
  console.log(req.body)//在服务器可以用req.body属性接受客户端发送的请求体数据 包括json和urlencoded
  //如果不配置解析表单数据的中间件，则req.body默认为undefined
  res.send('ok')
})

app.post('/book', (req, res) => {
  console.log(req.body)
  res.send('ok')
})