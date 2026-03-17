const express = require('express')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const postModel = require('./models/post.model')
const cors = require('cors')
 
const app = express()
app.use(cors())
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

app.post("/create-post", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Image file is required" })
        }
        
        if (!req.body.caption) {
            return res.status(400).json({ message: "Caption is required" })
        }

        const result = await uploadFile(req.file.buffer)

        console.log(result);
        
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        })

        res.status(201).json({
            message: "Post created successfully",
            post
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error creating post", error: error.message })
    }
})

app.get("/posts",async (req, res) => {

    const posts = await postModel.find()

    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
})


module.exports = app