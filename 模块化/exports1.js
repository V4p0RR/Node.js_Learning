//exports是module.exports的简化
//exports和module.exports指向同一个对象
//共享的东西最终还是以module.exports对象为准
module.exports.name = '傻逼'
console.log(module)
console.log(exports)
console.log(exports === module.exports)//指向同一个对象
