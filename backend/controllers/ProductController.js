import ProductModel from "../models/ProductModel.js";
import fs from "node:fs/promises"

export const CreateProduct = async (req,res)=>{
    const {name, price} = req.body;

    const newProduct = new ProductModel({
        name: name, 
        price: price, 
        image: req.file ? req.file.filename : null
    });
    await newProduct.save();
    res.status(201).json({message: "Product Created Successfully", product: newProduct});
}

export const GetProducts = async (req,res)=>{
    const products = await ProductModel.find();
    res.status(200).json(products);
}



export const DeleteProduct = async (req,res)=>{
    const deleted = await ProductModel.findByIdAndDelete(req.params.id)

    // if(deleted){
    //     await fs.unlink(`./uploads/${deleted.image}`)
    // }

    if(!deleted){
        res.status(404).json({message:"Product Not Founded"})        
    }
    res.status(200).json({message:"Product Deleted Successfully",deleted})
}

export const GetProductsById = async (req,res)=>{
    const products = await ProductModel.findById(req.params.id);
    res.status(200).json(products);
}

export const UpdateProduct = async (req,res)=>{
    const existing = await ProductModel.findById(req.params.id)
    if(!existing){
        res.status(404).json({message:"Product Not Founded"})  
    }

    const UpdateProduct = await ProductModel.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name,
            price: req.body.price,
            ...(req.file && {image: req.file.filename})
        },
        {new: true}
    )

    res.status(200).json({message: "Product Updated Successfully", UpdateProduct})

}