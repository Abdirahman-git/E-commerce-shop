const mongoose = require('mongoose');

const ecommerceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    images: [String],
    stock: {
        type: Number
    },
    size: [
        {
            type: String
        }
    ],
    category: {
        type: String,
        required: true
    },
    color: [
        {
            type: String
        }
    ]
});

module.exports = mongoose.model('product', ecommerceSchema);
