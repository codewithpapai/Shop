const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

const fruits = [
  { id: 1, name: 'Apple', price: 2.0 },
  { id: 2, name: 'Banana', price: 1.5 },
  { id: 3, name: 'Mango', price: 3.0 },
];

app.get('/api/fruits', (req, res) => {
  res.json(fruits);
});

// Cart endpoints would go here

app.listen(3000, () => console.log('API running on port 3000'));