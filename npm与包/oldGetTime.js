//传统的格式化时间方法
function dateFormat(dtStr) {
  const dt = new Date(dtStr)
  const year = dt.getFullYear()
  const month = addZero(dt.getMonth() + 1)//月份从0开始
  const data = addZero(dt.getDate())
  const hour = addZero(dt.getHours())
  const minute = addZero(dt.getMinutes())
  const second = addZero(dt.getSeconds())

  return `${year}-${month}-${data}-${hour}:${minute}:${second}`
}

function addZero(n) {  //补零函数
  return n > 9 ? n : '0' + n
}

module.exports.dateFormat = dateFormat
module.exports.addZero = addZero  //暴露成员