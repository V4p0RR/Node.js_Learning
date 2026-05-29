const express = require('express')
const app = express()
app.get('/server', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  //设置响应头 允许跨域
  const json = {   //设置对象
    name: '傻逼',
    age: 89
  }
  const str = JSON.stringify(json)   //把对象转化为json格式的字符串
  res.send(str) //response 传给Ajax的response
})
app.listen(8080, () => {
  console.log('succeed running')
})
