const express = require("express");
const {getAllProducts,addProduct,deleteProduct,updateProduct} = require("../Controllers/userController.controller");
const router = express.Router();

router.get("/allproducts",getAllProducts);
router.post("/addproduct",addProduct);
router.delete("/:id",deleteProduct);
router.put("/:id",updateProduct);

module.exports = router;