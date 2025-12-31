// import express from 'express';
// import dotenv from 'dotenv';
// import { connectDB } from '../config/db.js';
// import Product from '../models/product.model.js';
// dotenv.config();

// const app = express();

// app.use(express.json()); //allows us to use json data in req.body = called middleware

// app.get('/api/products', async (req, res) => {
//     try {
//         const products = await Product.find({});
//         res.status(200).json({ success: true, data: products });
//     } catch (error) {
//         console.log('Error fetching products:', error);
//         res.status(500).json({ success: false, message: 'Server Error' });
//     }
 
// app.post('/api/products', async (req, res) => {
//     const product = req.body;
//     if (!product.name || !product.price || !product.image) {
//         return res.status(400).json({ success: false, message: 'All fields are required' });
//     }
//     const newProduct = new Product(product);
//     try {
//         await newProduct.save();
//         res.status(201).json({ success: true, message: 'Product created successfully', data: newProduct });
//     } catch (error) {
//         console.error('Error creating product:', error);
//         res.status(500).json({ success: false, message: 'Server Error' });
//     }
// });

// app.delete('/api/products/:id', async (req, res) => {
//     try {
//         const { id } = req.params;
        
//         try{
//             await products.findByIdAndDelete(id);
//             res.status(200).json({ success: true, message: 'Product deleted successfully' });
//         }catch(err){
//             console.error('Error deleting product:', err);
//         }

//         const deletedProduct = await Product.findByIdAndDelete(id);
        
//         if (!deletedProduct) {
//             return res.status(404).json({ success: false, message: 'Product not found' });
//         }
        
//         res.status(200).json({ success: true, message: 'Product deleted successfully', data: deletedProduct });
//     } catch (error) {
//         res.status(404).json({ success: false, message: 'Product not found' });
//     }
//         console.error('Error deleting product:', error);
//         res.status(500).json({ success: false, message: 'Server Error' });
//     })
// });

// const startServer = async () => {
//     try {
//         await connectDB();
//         app.listen(5000, () => {
//             console.log('Server started at http://localhost:5000');
//         });
//     } catch (error) {
//         console.error('Failed to start server:', error);
//         process.exit(1);
//     }
// };

// startServer();
import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import productRoutes from './routes/product.rout.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware to parse JSON in req.body
app.use(express.json());

app.use("/api/products", productRoutes);

const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log('Server started at http://localhost:'+port);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();