//用express写接口
//导入express
const express = require('express')
//创建服务器实例
const app = express()


//路由模块
const apiRouter = express.Router()
//apiRouter.get(...)
module.exports = apiRouter//导出
//导入
//const apiRouter = require('./apiRouter.js)
//app.use('./api',apiRouter) 注册 指定前缀

app.use(express.urlencoded({ extended: false }))//引入解析的中间件
app.use(apiRouter) //注册解析的中间件必须要在注册路由之前


//编写GET接口
apiRouter.get('/get', (req, res) => {
  const query = req.query  //获取客户端的查询字符串
  res.send({
    status: 0,
    msg: 'GET请求成功',
    data: query
  })
  //访问http://127.0.0.1:8080/get?name=zs&age=20
})
//query只能解析url，body只能解析请求体

//编写POST接口
apiRouter.post('/post', (req, res) => {
  const body = req.body
  res.send({
    status: 0,
    msg: 'POST请求成功',
    data: body
  })
})



//启动服务器
app.listen(8080, () => {
  console.log('succeed running')
})
