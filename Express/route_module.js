//不建议将路由直接挂载到app上，推荐模块化路由
//1.创建路由模块对应的js文件
//2.用express.Router()创建路由对象
//3.向路由对象上挂载具体的路由
//4.用module.exports向外共享对象
//5.用app.use()函数注册路由模块

let express = require('express')
let router = express.Router()  //创建路由对象
router.get('/about', function (req, res) {
  res.send('关于页面')
})  //挂载
router.post('/user', function (req, res) {
  res.send('post请求成功')
})   //挂载
module.exports = router  //共享