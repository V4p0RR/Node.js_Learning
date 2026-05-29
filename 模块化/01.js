console.log('加载了01模块')

//module对象：
//在每个.js自定义模块中都有一个module对象，里面存放
//了和当前模块有关的信息
console.log(module)
//filename:完整的路径信息
//path:目录
//exports对象：默认为空，向外共享对象