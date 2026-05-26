const express = require('express');
const { placeOrder, getUserOrders, allOrders, updateStatus } = require('../controller/OrderController');
const userAuth = require('../middleware/userAuth');
const adminAuth = require('../middleware/adminAuth');

const orderRouter = express.Router();

// Admin Routes
orderRouter.post('/list', adminAuth, allOrders);
orderRouter.post('/status', adminAuth, updateStatus);

// User Routes
orderRouter.post('/place', userAuth, placeOrder);
orderRouter.post('/userorders', userAuth, getUserOrders);

module.exports = orderRouter;