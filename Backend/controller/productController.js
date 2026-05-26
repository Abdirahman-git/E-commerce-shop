const product = require('../model/product');

const createProduct = async (req, res) => {
    try {
        // check images first
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Fadlan sawir soo gali"
            });
        }

        // map images
        const imagesPath = req.files.map(file => `/images/${file.filename}`);

        const newProduct = new product({
            ...req.body,
            images: imagesPath
        });

        const savedProduct = await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: savedProduct
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        console.log("Fetching all products...");
        const products = await product.find()
        console.log(`Found ${products.length} products.`);
        res.json({success:true, count: products.length, data: products})
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
} 

const getSingleProduct = async (req, res) => {
    try {
        const { id } = req.params
        const singleProduct = await product.findById(id) 
        if (!singleProduct) {
            return res.json({success: false, message: "Product not found"})
        }
        res.json({success: true, data: singleProduct})
    }
    catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
}

const getRelatedProducts = async (req, res) => {
    try {
        const { category } = req.params;
        const { exclude } = req.query;

        // Marka hore soo hel badeecada hadda la fiirinayo si aan u ogaano magaceeda (title)
        const currentProduct = await product.findById(exclude);
        const titleWords = currentProduct ? currentProduct.title.split(' ')[0] : ''; // Ereyga koowaad ee magaca (sida "Jeans")

        const related = await product.find({
            _id: { $ne: exclude },
            $or: [
                { category: category },
                { title: { $regex: titleWords, $options: 'i' } } // Baadi goob magaca u eg
            ]
        }).limit(8);

        res.json({
            success: true,
            data: related
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ success: false, message: "Badeecada lama helin" });
        }
        res.json({ success: true, message: "Badeecada waa la tirtiray" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        let updateData = { ...req.body };

        // Handle image updates if new files are uploaded
        if (req.files && req.files.length > 0) {
            const imagesPath = req.files.map(file => `/images/${file.filename}`);
            updateData.images = imagesPath;
        }

        const updatedProduct = await product.findByIdAndUpdate(id, updateData, { new: true });
        
        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Badeecada lama helin" });
        }

        res.json({ 
            success: true, 
            message: "Badeecada waa la cusboonaysiiyay", 
            data: updatedProduct 
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false, 
            message: "Server Error", 
            error: error.message 
        });
    }
};

module.exports = { createProduct, getAllProducts, getSingleProduct, getRelatedProducts, deleteProduct, updateProduct }; 