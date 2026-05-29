//module.exports对象可以把模块内的成员共享出去
//用require导入自定义模块时，得到的
//永远是module.exports所指向的对象

//如果更改了exports指向的对象，引入的东西也会改变

//向module.exports对象上挂载username属性
module.exports.username = '张三'
//挂载函数
module.exports.sayHello = function () {
  console.log(`你好，我叫${this.username},今年${this.age}岁了`)
}
const age = 20
module.exports.age = age //挂载私有成员

//注意：如果把一个对象赋值给exports，他指向的对象会发生改变，两个不指向同一个对象了
