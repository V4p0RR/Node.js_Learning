//express.static()方法  创建一个静态资源服务器
//向外开放public下的图片，css，js文件等
//app.use(express.static('public'))
//就可以通过https://localhost:3000/css/style.css
//存放静态资源的文件夹不出现在url中
//如果想要url中出现这个文件夹 即添加前缀
//用app.use('/files',express.static('./files'))
const express = require('express')
const path = require('path')
const app = express()
app.listen(8080, () => {
  console.log('express succeed running at http://127.0.0.1:8080')
})
app.use(express.static(path.join(__dirname, 'static1')))
//要托管多个文件夹 多次调用该函数
//会根据托管的顺序来访问静态资源
console.log('nodemon')