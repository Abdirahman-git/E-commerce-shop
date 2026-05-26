const jwt = require('jsonwebtoken')

const adminAuth = async (req, res, next) => {
    console.log("RAW AUTH HEADER:", req.headers.authorization);
    try {
        const auth = req.headers.authorization
        
        if (!auth || !auth.startsWith('Bearer')) {
            return res.json({ success: false, message: "Not Authorized" })
        }

        const token = auth.split(" ")[1]
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        if (decode.role !== "admin") {
            return res.json({ success: false, message: "Only admin" })
        }

        // Added from latest image
        req.admin = decode
        next()

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

module.exports = adminAuth