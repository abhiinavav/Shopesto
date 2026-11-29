
import express from "express"
import { addproduct, deleteproduct, getallprod, updateproduct } from "../controller/productcontroller.js";
import middleware from "../middlewaree/usermiddleware.js";

const productrouter = express.Router();

productrouter.post("/product", middleware, addproduct)
productrouter.get("/product", getallprod)

productrouter.put("/product/:id", middleware, updateproduct);
productrouter.delete("/product/:id", middleware, deleteproduct);

export default productrouter