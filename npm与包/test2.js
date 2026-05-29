//通过npm引入包的方式格式化时间
//用npm安装moment包并引入
//参考moment官方api文档对时间格式化
//安装包的命令： npm.install 包的完整名称
//简写： npm i 完整包名
//去npmjs.com有命令
//导入moment
const moment = require('moment')

const date = moment().format('YYYY-MM-DD HH:mm:ss')
console.log(date)