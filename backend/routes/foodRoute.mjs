import express from 'express';
import {
    addFood,
    deleteFood,
    listFood,
    removeFood,
    updateFood
    
} from '../controllers/foodController.mjs';
import multer from 'multer';
 
const foodRouter = express.Router();



//Image Storage Engine
const storage = multer.diskStorage({
   
    filename: (req, file, cb) => {
        return cb(null,`${Date.now()}${file.originalname}`)
    },
     destination: "uploads",
})

const upload = multer({ storage: storage })

foodRouter.post('/add', upload.single("image"), addFood)
foodRouter.get('/list', listFood)
foodRouter.post('/remove',removeFood)


export default foodRouter;