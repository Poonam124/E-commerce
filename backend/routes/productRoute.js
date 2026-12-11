import {  addProduct, listProducts, removeProduct, singleProduct, getImage  } from "../controllers/productController.js";
import express from "express";
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

//api endpoint for add product
productRouter.post('/add',adminAuth, upload.fields([{name:'image1',maxCount:1},{name:'image2',maxCount:1},{name:'image3',maxCount:1},{name:'image4',maxCount:1}]), addProduct);
productRouter.get('/list', listProducts);
productRouter.post('/remove', adminAuth,removeProduct);
productRouter.get('/single/:id', singleProduct);
productRouter.get('/image/:id', getImage);


export default productRouter;