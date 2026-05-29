//中间件的分类


//1.应用级别的中间件
//通过app.use app.get app.post 绑定到app实例上的中间件
//全局中间件和局部中间件



//2.路由级别的中间件
//绑定到express.Router实例上的中间件
//用法和应用级别的没有区别
//router.use(function(req,res,next){...})



//3.错误级别的中间件
//捕获项目中发生的异常错误
//必须包含4个形参 err,req,res,next
//throw new Error('服务器内部发生了错误')  抛出自定义异常方式
//用err.message获取错误消息
//throw代码会让项目崩溃 让后面的代码不执行
//如果定义了全局错误中间件，会捕获全局错误，让代码继续执行
//必须在路由之后定义 因为要捕获异常



//4.Express内置的中间件
//  express.static 托管静态资源

//  express.json  解析json格式的请求体数据
//application/json
//app.use(express.json())

//  express.urlencoded 解析URL-encoded格式的请求体数据
//app.use(express.urlencoded({ extended:false }))
//application/x-www-form-urlencoded
//extended属性：是否使用第三方模块解析 false为不使用



//5.第三方的中间件
//常用body-parser中间件来解析请求体数据
//npm install body-parser
//用app.use()注册中间件
//用法与express解析中间件基本相同，因为express的解析中间件就是基于body-parser进一步封装的
