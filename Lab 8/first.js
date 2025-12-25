// const fs = require("fs")
// console.log("starting to read file")
// let data = fs.readFileSync("example.txt", "utf-8")
// console.log(data)

const express = require("express")
const app = express()
const port = 3000
app.use(express.json())

let posts = [
    { id: 1, title: "First Post", content: "This is the first post.", comments: ["first comment on first post"] },
    { id: 2, title: "Second Post", content: "This is the second post.", comments: ["first comment on second post"] }
]

app.get("/posts", (req, res) => {
    res.json(posts)
})

app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id))
    res.json(post)
})

app.get("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id))
    res.json(post.comments)
})

app.post("/posts", (req, res) => {
    const newPost = {
        id: posts.length + 1,
        title: req.body.title,
        content: req.body.content,
        comments: req.body.comments || []
    }
    posts.push(newPost)
    res.send("Post added successfully")
}) 

app.post("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id))
    post.comments.push(req.body.comment)
    res.send("Comment added successfully")
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
// To run this code, make sure you have Express installed:

