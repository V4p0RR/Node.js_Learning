const express = require('express')
const useRouter = require('./route_module') //导入路由模块
const app = express()
app.use(useRouter) //注册路由模块  和之前的一样
//app.use()的作用就是注册全局中间件
//为路由模块添加访问前缀：
//app.use('/api',useRouter)
//访问时用/api/about之类的访问
app.listen(8080, () => {
  console.log('express succeed running at http://127.0.0.1:8080')
})
