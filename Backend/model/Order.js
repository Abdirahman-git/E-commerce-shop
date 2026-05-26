const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    orderItems: {
        type: Array,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    shippingAddress: {
        type: Object,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: 'Pending'
    },
    paymentMethod: {
        type: String,
        required: true,
        default: 'COD'
    },
    payment: {
        type: Boolean,
        required: true,
        default: false
    },
    date: {
        type: Number,
        required: true
    }
}, { minimize: false });

const orderModel = mongoose.models.order || mongoose.model('order', orderSchema);

module.exports = orderModel;
