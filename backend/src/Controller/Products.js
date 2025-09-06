import generateKeywords from "../Utils/Keywords";

export const fetchAllProducts = async(req , res) => {
    const products = Product.findAll();
    res.status(202).json({"message":"Products fetched successfully","products":products})
}


export const postProducts = async(req ,res )=>{
    const { name, description, price, category, image } = req.body;

    const keywords = generateKeywords(name , description +category);
    
    const product = await Product.create({
        name,
        description,
        price,
        category,
        image,
        keywords
    });
    res.status(201).json({"message":"Product added successfully","product":product})
}




