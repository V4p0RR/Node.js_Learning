const express = require('express')
//app.get()方法 监听客户端GET请求
//app.get('请求URL',function(req,res){
//函数体
//})
//参数1：客户端请求的url地址 参数2：请求对应的处理函数
//req:请求对象 包含请求相关的属性和方法
//res：响应对象 包含响应相关的属性和方法

//app.post()方法 监听客户端post请求 和app.get()类似
//app.post('请求url',function(req,res){
//函数体
//})

//res.send()方法 把处理好的内容发送给客户端

const app = express()
app.listen(8080, () => {
  console.log('express server running at http://127.0.0.1:8080')
})
app.get('/user', (req, res) => {
  res.send({ name: 'wen', age: 20, gender: '男' }) //转化为json对象
}) //处理get请求

app.post('/user', (req, res) => {
  res.send('请求成功') //响应文本字符串
})

//通过req.query对象，可以访问到客户端通过查询字符串的形式，发送到服务器的参数
//默认为空
//客户端使用 ?bane=zs&age=20这种查询字符串形式发送到服务器的参数
//用 req.query.name req.query.age访问
app.get('/', (req, res) => {
  console.log(req.query)  //通过req.query可以获取到客户端发送的查询参数
  res.send(req.query)  //默认为空对象
})
//通过访问https://127.0.0.1:8080/?name=zs&age=20

//通过req.params对象访问url中通过：匹配到的动态参数
//params对象默认为空
//里面存放通过：动态匹配到的参数值
app.get('/user/:id/:name', (req, res) => {  //: + 动态参数名字 可以有多个
  console.log(req.params)
  res.send(req.params)
})  //访问https://127.0.0.1:8080/user/666