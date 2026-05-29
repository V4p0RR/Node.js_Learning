const module_test1 = require('./module_test1')
console.log(module_test1) //得到module.exports指向的对象，默认为空
module_test1.sayHello()