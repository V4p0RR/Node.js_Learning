// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const arrayBase = require('./arrayBase');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const users = {
  admin: '123456',
  test: 'password'
};

// 登录接口
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const success = users[username] === password;
  res.json({ jsonobj: { success } });
});

// 查询接口
app.post('/api/query', (req, res) => {
  const { username, index = 0 } = req.body;
  const pageSize = 2;
  const total = arrayBase.length;
  const start = index;
  const result = arrayBase.slice(start, start + pageSize).map(item => ({
    name: item.name,
    remark: `价格为${item.price}元`,
    stock: item.stock,
    username,
    imageUrl: item.imageUrl, // 
  }));

  res.json({
    jsonobj: {
      requestTime: new Date().toISOString(),
      total,
      list: result
    }
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
