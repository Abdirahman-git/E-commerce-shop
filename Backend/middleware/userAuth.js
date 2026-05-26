const jwt = require('jsonwebtoken')

const userAuth = async (req, res, next) => {
    try {
        const auth = req.headers.authorization
        
        if (!auth || !auth.startsWith('Bearer')) {
            return res.json({ success: false, message: "Not Authorized" })
        }

        const token = auth.split(" ")[1]
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        // Attach decoded info (user id/role) to the request object
        req.user = decode
        
        next()

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

module.exports = userAuth