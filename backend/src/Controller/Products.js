export const fetchAllProducts = (req , res) => {
    let products = Product.findAll();
    res.status(202).json({"message":"Products fetched successfully","products":products})
}


