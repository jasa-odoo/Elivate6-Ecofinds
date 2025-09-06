import generateKeywords from "../Utils/Keywords";

export const fetchAllProducts = async(req , res) => {
    try{
        const products = Product.findAll();
        res.status(202).json({"message":"Products fetched successfully","products":products})
    }catch (error){
        res.status(500).json({error: error.message})
    }
}


export const postProducts = async(req ,res )=>{
    try {
        const { name, description, price, category, image } = req.body;

    // const product = await Product.create({
    //     name,
    //     description,
    //     price,
    //     category,
    //     image
        
    // });

    const keywords = generateKeywords(name , description +category);

    // const keywordId = await keywords.create({
    //     keywords[i],
    //     productId.append(product.id), 
    // });

    res.status(201).json({"message":"Product added successfully","product":product})
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}




