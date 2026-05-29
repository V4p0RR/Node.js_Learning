// 中间件：特指业务流程的中间处理环节，对请求进行预处理
//格式：
//app.get('/',function(req,res,next){  中间件函数next的形参列表中，必须包含next()参数
//  next();
//})
//next()函数把流转关系转交给下一个中间件或路由
//当前中间件的业务处理完毕后，调用next()函数

//全局生效的中间件：客户端发起的任何请求，到达服务器之后都会触发的中间件
//通过调用app.use(中间件函数)，即可定义

const express = require('express')
const app = express()

const mw = function (req, res, next) {
  console.log('最简单的中间件函数')
  const time = Date.now()
  req.startTime = time    //给req挂载时间
  next()
}
const mw2 = function (req, res, next) {
  console.log('第二个中间件函数')
  next()
}
app.use(mw) //注册为全局生效的中间件
app.use(mw2)
//用app.use()连续定义多个全局中间件
//根据定义的顺序执行中间件

//简便写法：app.use(function (req, res, next) {
//console.log('最简单的中间件函数')
//next()
//})


//多个中间件之间共享同一份req,res，可以在上游的中间件中，为req res添加属性或方法，给下面的中间件或路由使用
//如在上游定义req.a = 10，在下面的路由能访问到

//不使用app.use()定义的中间件，叫局部生效的中间件
const mw3 = function (req, res, next) {
  console.log('这是局部生效的中间件');
  next()
}




//调用局部生效的用法 多了中间的中间件参数
app.get('/', mw3, (req, res) => {  //调用局部生效中间件的用法
  res.send('Home page' + req.startTime)  //在下游可以访问
})//mw3只有请求'/'才生效
//多个中间件的写法：
//app.get('/',mw1,mw2...,(req,res)=>...)
// 或者用方括号把他们括起来

app.get('/user', (req, res) => {
  console.log('调用了user路由')  //先执行了mw中间件，再执行了路由
  res.send('User page' + req.startTime)
})

app.post('/', (req, res) => {
  res.send('succeed')
})

app.listen(8080, () => {
  console.log('http://127.0.0.1:8080')
})

//app.use(mw)  前面路由响应了，结束了，不会执行mw
//注意事项：
//1.一定要在路由之前注册中间件
//2.多个中间件共享req，res
//3.最后一个中间件可不执行next
