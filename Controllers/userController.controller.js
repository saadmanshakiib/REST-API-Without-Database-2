const {v4 : uuidv4} = require("uuid");
let allProducts = require("../Models/product.model");
const { all } = require("../Routes/product.router");

const getAllProducts=(req,res)=>{
    res.status(200).json({allProducts});
}

const addProduct=(req,res)=>{
    const {prodcutName,productTtype} = req.body;
    const newProduct = {
        id : uuidv4(),
        name : req.body.name,
        type : req.body.type
    }
    allProducts.push(newProduct);
    res.status(200).json({newProduct});
}

const deleteProduct = (req, res) => {
    const { id } = req.params;
    console.log(id);
    allProducts = allProducts.filter(
        (ap) => ap.id !== id
    );
    res.status(200).json({ allProducts });
};

const updateProduct=(req,res)=>{
    const {id} = req.params;
    const {name,type} = req.body;
    allProducts
    .filter((ap)=>ap.id === id)
    .map((newProduct)=>{
        newProduct.name = name;
        newProduct.type = type;
    })

    res.status(200).json({allProducts});
}

module.exports = {getAllProducts,addProduct,deleteProduct,updateProduct};