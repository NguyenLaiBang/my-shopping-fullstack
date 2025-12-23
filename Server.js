const express = require('express');
const MySQL = require('MySQL2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Kết nối với MySQL
const db = MySQL.createConnection({
host: 'localhost',
user: `VoHoQuocBao`,
password: 'Bao19012006', // Thay password bằng mật khẩu MySQL mà ta đã đăng ký trước đó
database: 'shopping_cart'
});

db.connect((err) => {
if (err) throw err;
console.log('Connected to MySQL');
});


app.get('/api/cart', (req, res) => {
db.query('SELECT * FROM cart_items', (err, results) => {
if (err) throw err;
res.json(results);
});
});
// API để thêm sản phẩm vào giỏ hàng
app.post('/api/cart', (req, res) => {
const { name, price, quantity } = req.body;
const query = 'INSERT INTO cart_items (name, price, quantity) VALUES (?, ?,})';
db.query(query, [name, price, quantity], (err, result) => {
if (err) throw err;
res.json({
id: result.insertId,
name,
price,
quantity
});
});
});
// Chạy server tại port 5000 nếu lỗi xung đột cổng có thể đổi thành công khác
// có thể đổi thành 5001 hoặc 5002
app.listen(5000, () => {
console.log('Server is running on port 5000');
})