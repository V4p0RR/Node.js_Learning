const express = require('express')
const app = express()

app.all('/axios', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.send('操你妈')
})









app.listen(8080, () => {
  console.log('succeed running!')
})