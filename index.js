const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.path}`);
  next();
});
const checkAge = (req, res, next) => {
  const age = Number(req.query.age);
  if (!req.query.age || age < 18) {
    return res.status(400).json({
      error: 'Tuổi không hợp lệ hoặc dưới 18'
    });
  }
  next();
};

app.get('/api/info', checkAge, (req, res) => {
  const { name, age } = req.query;
  res.json({
    name,
    age: Number(age),
    message: `Xin chào ${name}! Bạn ${age} tuổi.`
  });
});

let idCounter = 1;

app.post('/api/register', (req, res) => {
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    return res.status(400).json({
      error: 'Vui lòng điền đầy đủ thông tin'
    });
  }

  res.json({
    id: idCounter++,
    name,
    age: Number(age),
    email,
    message: `Đăng ký thành công cho ${name}!`
  });
});

app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server đang chạy: http://localhost:${PORT}`);
});