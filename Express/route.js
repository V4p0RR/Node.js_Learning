//在express中，路由就是客户端的请求与服务器处理函数之间的映射关系
//在express中分3部分组成：

//1.请求的类型


//2.请求的url地址



//3.处理函数

//app.METHOD(PATH,HANDLER)
//METHOD = GET||POST  请求的类型
//path  请求的url地址
//handler  处理函数

//如一个简单的路由 app.get('/',function(req,res){
//  ...
//})
//把这个路由挂载到了app实例上


//每当一个请求到达服务器之后，需要先经过路由的匹配，匹配成功后才会调用对应的函数
//会按照路由的顺序进行匹配，只有类型和url都匹配成功，才会调用函数


const express = require('express')
const app = express()
app.get('/about', function (req, res) {
  res.send('关于')
})
app.post('/user', function (req, res) {
  res.send('请求成功')
})
app.listen(8080, () => {
  console.log('express succeed running at http://127.0.0.1:8080')
})