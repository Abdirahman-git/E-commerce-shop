const express = require('express')
const { userRegister, userLogin, adminLogin } = require('../controller/userController')

const userRouter = express.Router()

// User Routes
userRouter.post('/register', userRegister)
userRouter.post('/login', userLogin)

// Admin Route
userRouter.post('/admin-login', adminLogin)

module.exports = userRouter