//path模块是用来处理路径的模块
//path.join()方法，将多个路径片段拼接成一个完整的路径字符串
//path.basename(),可以获取路径中的最后一部分，常用于把路径字符串中将文件名解析出来
//使用前先导入path模块
const fs = require('fs')
const path = require('path')

//path.join方法
//path.join([...paths])
//paths<string>路径片段的序列
//返回值<string>
const pathStr = path.join('/a', 'b/c', '../', './d', 'e')
console.log(pathStr)  //  ../返回上一级，会把上一级路径抵消掉
const pathStr1 = path.join(__dirname, './path.js')
console.log(pathStr1) // 输出当前文件所在目录


//path.basename方法
//path.basename(path[,ext])
//path<string>必选参数 表示一个路径的字符串
//ext<string> 可选参数 表示文件扩展名  传入可移除文件扩展名
//返回值：<string> 表示路径中的最后一部分
const fpath = '/a/b/c/index.html'
let fullname = path.basename(fpath)
console.log(fullname)
let nameWithoutExt = path.basename(fpath, '.html')
console.log(nameWithoutExt)
let name = path.basename(__dirname)
console.log(name)
