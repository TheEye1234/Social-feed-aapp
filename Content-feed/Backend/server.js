import express from 'express'
import cors from 'cors'
import connectDB from './src/database/db.js'
import dotenv from 'dotenv'
import multer from 'multer'
import uploadfile from './src/database/imagekit.js'
import postModel from './src/model/post.model.js'




dotenv.config()
const app = express()
// app.use(express.json())
app.use(cors())

const upload = multer({ storage: multer.memoryStorage() })

app.post('/create-post', upload.single("image"), async (req, res) => {
    console.log(req.body)
    console.log(req.file)
    const result = await uploadfile(req.file.buffer)
    console.log(result)
    const post = await postModel.create({ image: result.url, caption: req.body.caption })
    return res.status(201).json({ message: 'post created', post })


})


app.get("/posts", async (req, res) => {
    const posts = await postModel.find()
    return res.status(200).json({ message:"post fetched successfully",posts })
})

app.listen(3000, () => {
    console.log("Server is running in 3000 port")
})
connectDB
    ()