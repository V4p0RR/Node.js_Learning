//文件系统模块fs
//官方提供的操作文件的模块
//导入方法：
const fs = require('fs')
//赋值给fs，以后通过fs调用
//fs.readFile() 读取指定文件中的内容
//fs.writeFile() 向指定的文件中写入内容

//1.fs.readFile
//格式：fs.readFile(path[,options],callback)
//[]括起来的为可选参数，其余的是必选参数
//path：必选参数，字符串，表示文件的路径
//options:可选参数，表示以什么编码格式来读取文件
//callback：必选参数，回调函数，文件读取完后，通过回调函数拿到结果 err：失败的结果 dataStr：成功的结果
fs.readFile('E:/WEB/someworks/Node.js_Learning/fs文件系统模块/txt/one.txt', 'utf8', function (err, dataStr) {
  console.log(err)
  console.log('------')
  console.log(dataStr)//如果读取成功，err = null
  //如果读取失败，dataStr = undefined err是错误对象
  if (err) {
    console.log('读取失败' + err.message);
  }
  else {      //判断是否读取成功 注：null也是false
    console.log('读取成功')
  }
})



//2.writeFile()
//格式：fs.writeFile(file,data[,options],callback)
//file:必选参数，指定文件路径的字符串
//data：必选参数，表示要写入的内容
//options：可选，以什么格式写入，默认utf8
//callback:必选，文件写入完成后的回调函数
//重复调用时，新写入的内容会覆盖旧内容
fs.writeFile('fs文件系统模块/txt/two.txt', 'Hello!', function (err) {
  console.log(err);
  if (err) {
    console.log('写入失败' + err.message)
  }
  else {
    fs.readFile('fs文件系统模块/txt/two.txt', 'utf8', function (err, dataStr) {
      console.log('写入成功' + dataStr)
    })
  }
})

//注意：路径动态拼接的问题  （以./或../开头的相对路径）
//代码在运行时，会以执行node命令时所处的目录，动态拼接出被操作文件的完整路径
//__dirname表示文件当前所处的目录 不会动态变化
console.log(__dirname)