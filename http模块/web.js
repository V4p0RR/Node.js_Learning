//基本步骤
//1.导入http模块
//2.创建web服务器实例
//3.使用on方法为服务器实例绑定request事件，监听客户端的请求
//4.用.listen()方法，启动当前web服务器实例
const fs = require('fs')
const http = require('http')
const server = http.createServer()
server.on('request', function (req, res) {
  //req是请求对象，非必须，包含了客户端相关的数据和属性
  //如：req.url是客户端请求的url地址
  //req.method是客户端的method请求类型

  //res是响应对象，非必须，包含了与服务器相关的数据和属性
  //如：要发送到客户端的字符串
  //res.end()方法：向客户端发送指定内容，并结束这次请求的处理过程
  console.log('Someone visit my web server')
  console.log(req.url, req.method)
  res.setHeader('Content-Type', 'text/html; charset = utf-8')//如果返回中文乱码，手动在响应头设置编码
  res.end(`your request method is ${req.method}`)
})//只要有客户端请求，就触发request事件
//on()接受两个参数 第一个是事件的名称request<string>
//第二个是触发request事件时执行的回调函数 有req（请求）,res（响应）两个形参
server.listen(8080, function () {
  console.log('http server running at http://127.0.0.1:8080')  //如果端口是80可被省略
})
//第一个参数是web服务的端口号 第二个是回调函数



