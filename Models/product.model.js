const {v4 : uuidv4} = require("uuid");

const products = [

{
    id : uuidv4(),
    name : "Iphone 15",
    type : "Mobile"
},
{
    id : uuidv4(),
    name : "Macbook Air M4",
    type : "Laptop"
}
]

module.exports = products;