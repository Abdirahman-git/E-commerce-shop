const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const connectedDB = require('./config/mongoDB');
const productRouter = require('./routes/productRouter');
const userRouter = require('./routes/userRouter');
const orderRouter = require('./routes/orderRouter');

connectedDB();

const app = express();

app.use(cors());
app.use(express.json());

// serve images folder
// serve images folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// root health check
app.get('/', (req, res) => {
    res.json({ message: "E-commerce Backend is running!" });
});

// routes
app.use('/api/product', productRouter);

//user routes
app.use('/api/user', userRouter);

//order routes
app.use('/api/order', orderRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/`);
});