const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const validator = require('validator')
const userModel = require('../model/userModel')

// --- User Registration ---
const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const existUser = await userModel.findOne({ email })
        if (existUser) {
            return res.json({ success: false, message: 'User Already Exists' })
        }

        if (!name || !email || !password) {
            return res.json({ success: false, message: "All fields are required" })
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please Enter email" })
        }

        // Hashing password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })

        const user = await newUser.save()
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2h' })

        res.json({ success: true, message: "User registered successfully", token })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// --- User Login ---
const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2h' })

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role
            }
        })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

// --- Admin Login ---
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        // Verify against Admin credentials in .env
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(
                { email, role: 'admin' }, 
                process.env.JWT_SECRET, 
                { expiresIn: '2h' }
            )
            res.json({ success: true, message: "Admin login successfully", token })
        } else {
            res.json({ success: false, message: "Invalid Admin Credentials" })
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

module.exports = { userRegister, userLogin, adminLogin }
