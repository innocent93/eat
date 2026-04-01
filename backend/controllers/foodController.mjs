
import foodModel from "../models/foodModel.mjs";
import mongoose from "mongoose"
import fs from 'fs'




//add food item

const addFood = async (req,res) => {
    
    let image_filename = `${req.file.filename}`;

    const food = new foodModel({
     
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })

    try {
        await food.save();
        res.json({success:true,message:"Food Added"})
    } catch (error) {
        console.log(error);
        res.json({
            success:false,message:"Error"
        })
        
    }

// res.send("wow")

}

//all food list:to display all the food in our database
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

//remove food item

const removeFood = async (req , res) => {

  try {
      const food = await foodModel.findById(req.body.id);
      fs.unlink(`uploads/${food?.image}`, ()=>{})
      
      await foodModel.findByIdAndDelete(req.body.id);
      res.json({success:true,message:"Food Removed"})
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" })
    
  }
  
//   const { id } = req.params;

//     const food = await foodModel.findOne({ _id: id });
//      fs.unlink(`uploads/${food?.image}`, () => { })

//     if (!food) {
//        return res.status(404).json(`No food with id : ${id}`)
  
//   }

//   await foodModel.findOneAndDelete(id);
//   res.status(200).json({ msg: 'Success! food removed.' });

  
}
// delete a workou
const deleteFood = async (req, res) => {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({error: 'No such foood'})
  }
    const food = await foodModel.findById({ _id: id });
       fs.unlink(`uploads/${food?.image}`, () => { })

  

  if (!food) {
    return res.status(400).json({error: 'No such food'})
  }
   await foodModel.findOneAndDelete({ _id: id });
  res.status(200).json({ msg: 'Success! food removed.' });
}

const updateFood = async (req, res) => {
    const { id } = req.params;

    const food = await foodModel.findById({ _id: id },req.body);
     

    if (!food) {
       return res.status(404).json(`No food with id : ${id}`)
  
  }

  await foodModel.findOneAndUpdate(id);
  res.status(200).json({ msg: 'Success! food updated.' });
    
}

export {
    addFood,
    listFood,
    removeFood,
    deleteFood,
    updateFood
}