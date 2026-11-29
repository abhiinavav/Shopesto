
import Product from "../models/productmodel.js"

export const addproduct = async(req,res) => {

    try {
        const product = req.body
        const newproduct = await Product.create(product)

         res.status(201).json({ message: "Product added Sucessfully",success: true, newproduct });

    } catch (error) {

        res.status(500).json({ message: "Product Add Error",success: false, error: error.message });

    }

}


export const getallprod = async(req,res)=>{
    try {

        const products = await Product.find();
         res.status(200).json({ success: true, products })
        
    } catch (error) {
        
         res.status(500).json({ message: "Product is not Found : Error",success: false, error: error.message });
    }
}


// UPDATE PRODUCT
export const updateproduct = async (req, res) => {
    try {
        if (req.accountType !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admins can update products"
            });
        }

        const { id } = req.params;

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Product update failed",
            error: error.message
        });
    }
};


// DELETE PRODUCT
export const deleteproduct = async (req, res) => {
    try {
        if (req.accountType !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admins can delete products"
            });
        }

        const { id } = req.params;

        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Product deletion failed",
            error: error.message
        });
    }
};
