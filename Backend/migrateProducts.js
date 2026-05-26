const mongoose = require('mongoose');
const Product = require('./model/product');

const MONGODB_URL = "mongodb://localhost:27017/ecommerce";

const migrate = async () => {
    try {
        console.log("Attempting to connect to MongoDB...");
        await mongoose.connect(MONGODB_URL);
        console.log("Connected to MongoDB successfully!");

        const products = await Product.find({});
        console.log(`Found ${products.length} products to check...`);
        
        for (let product of products) {
            let updated = false;
            const title = (product.title || "").toLowerCase();

            if (title.includes("abaya")) {
                product.category = "abaya";
                product.color = ["Black"];
                updated = true;
            } else if (title.includes("jeans")) {
                product.category = "jeans";
                product.color = ["Blue"];
                updated = true;
            } else if (title.includes("bag")) {
                product.category = "bag";
                product.color = ["Black"];
                updated = true;
            }

            if (updated) {
                await product.save();
                console.log(`✅ Updated [${product.title}] -> Category: ${product.category}, Color: ${product.color}`);
            } else {
                console.log(`ℹ️ Skipped [${product.title}] (No matching rules)`);
            }
        }

        console.log("\nMigration completed successfully! All items are now synchronized with the frontend filters.");
        process.exit(0);
    } catch (err) {
        console.error("❌ Migration failed:", err);
        process.exit(1);
    }
};

migrate();
