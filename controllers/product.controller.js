


import slugify from "slugify";
import Product from "../models/product.model.js";
import { uploadToCloudinary } from "../utils/cloudinaryUpload.js";



//create product controller

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, categories } = req.body;
    if (!name || !description || !price) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    let photoUrls = [];
   
    if (req.files && req.files.length > 0) {
  for (const file of req.files) {
    try {
      const url = await uploadToCloudinary(file.buffer, 'product_photo'); 
     /*  console.log("Cloudinary URL:", url);  */
      photoUrls.push(url); 
    } catch (err) {
      console.log("Cloudinary upload failed:", err.message); 
    }
  }
}

    const product = new Product({
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description,
      price,
      categories: categories ? categories.split(',').map(c => c.trim()) : [],
      photos: photoUrls
    });

    await product.save();
    return res.status(201).json({ success: true, product });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};


//get all products controller

export const getAllProducts=async(req,res)=>{

  try{

    const products=await Product.find().sort({createdAt:-1});

    return res.status(200).json({
      success:true,
      products
    })

  }catch(error){

    return res.status(500).json({
      success:false,
      message:'Internal server error'
    })
  }
}

//get single product

export const getProductBySlug=async(req,res)=>{

  try{

    const {slug}=req.params;

    const product=await Product.findOne({slug});

    if(!product) return res.status(404).json({
      success:false,
      message:'Product not found'
    })
    
    return res.status(200).json({
      success:true,
     product
    })


  }catch(error){

    return res.status(500).json({
      success:false,
      message:'Internal server error'
    })
  }
}

//product delete controller

export const productDeleteBySlug=async(req,res)=>{

  try{

    const {slug}= req.params;

    const product= await Product.findOneAndDelete({slug});

    if(!product){

      return res.status(404).json({
        success:false,
        message:'Product not found'
      })
    }

    return res.status(200).json({
      success:true,
      message:'Product deleted successfully'
    })

  }catch(error){

    return res.status(500).json({
      success:false,
      message:'Internal server error'
    })
  }
}

//update product controller

export const updateProductBySlug = async (req, res) => {
  try {
    const { name, description, price, discount, inStock, status, categories } = req.body;
    const { slug } = req.params;

    const product = await Product.findOne({ slug });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Update fields
    if (name) {
      product.name = name;
      product.slug = slugify(name, { lower: true, strict: true });
    }
    if (description) product.description = description;
    if (price !== undefined) product.price = price;
    if (discount !== undefined) product.discount = discount;
    if (inStock !== undefined) product.inStock = inStock;
    if (status) product.status = status;

    // Update categories
    if (categories) {
      const categoryArray = Array.isArray(categories)
        ? categories.map(c => c.trim()).filter(Boolean)
        : categories.split(/[\s,;]+/).map(c => c.trim()).filter(Boolean);
      product.categories = categoryArray;
    }

    // Update photos
    
    if (req.files && req.files.length > 0) {
  const photoUrls = [];
  for (const file of req.files) {
    const url = await uploadToCloudinary(file.buffer, 'product_photo');
    photoUrls.push(url);
  }
  product.photos = photoUrls; 
}

    await product.save();

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

