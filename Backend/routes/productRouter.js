const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer');
const { createProduct, getAllProducts, getSingleProduct, getRelatedProducts, deleteProduct, updateProduct } = require('../controller/productController');
const adminAuth = require('../middleware/adminAuth');
// GET all products
router.get('/getAllProduct', getAllProducts);

// GET single product
router.get('/getSingleProduct/:id', getSingleProduct);

// GET related products
router.get('/getRelated/:category', getRelatedProducts);

// POST create product (with image upload)
router.post('/createProduct', adminAuth, upload.array('images', 5), createProduct);

// DELETE product
router.delete('/deleteProduct/:id', adminAuth, deleteProduct);

// POST update product
router.post('/updateProduct/:id', adminAuth, upload.array('images', 5), updateProduct);

module.exports = router;
