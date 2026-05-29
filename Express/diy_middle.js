//自定义中间件
//需要监听req的data事件和end事件
//用内置的querystring解析请求体数据
//把解析出来的数据挂载到req.body上
//把自定义中间件封装为模块

const express = require('express')
const qs = require('querystring')
//querystring模块的parse()函数，能把查询字符串解析成对象的格式
const app = express()
app.listen(8080, () => {
  console.log('succeed running')
})


//解析表单数据的中间件
//注意：如果发送的数据量太大，无法一次性发送完毕，客户端会把数据切割后，分批发送到服务器
//也就是data事件可能会触发多次 需要手动对数据进行拼接
//data事件表示接收到的数据，end事件表示数据发送完成了

//定义自定义中间件
const diyBodyParser = function (req, res, next) {
  let str = ''//存储客户端发来的请求体数据
  req.on('data', (chunk) => { //监听req的data事件（客户端发送的新的数据请求）
    str += chunk //拼接请求体数据 隐式转换为字符串类型
  }) //on给对象绑定事件，详情见http笔记

  //监听req的end事件（请求体发送完毕后自动触发）
  req.on('end', () => {
    // console.log(str) 
    const body = qs.parse(str)//把str解析成对象格式
    console.log(body)
    req.body = body//把body挂载到req上，供下游使用
    next()
  })
}

app.use(diyBodyParser) //注册

app.post('/user', (req, res) => { //中间件没有next则不执行
  res.send(req.body)
})

module.exports = diyBodyParser //向外导出中间件
//引入方式：
//const diyBodyParser = require('diy_middle')
//app.use(diyBodyParser) 注册

