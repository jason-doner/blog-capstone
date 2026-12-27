import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

var titles = [];
var posts = [];

app.use(bodyParser.urlencoded({extended: true}));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.post("/create", (req, res) => {
    let blogTitle = req.body["title"];
    let blogPost = req.body["blog-post"];
    titles.push(blogTitle);
    posts.push(blogPost);
    res.render("index.ejs", {titles: titles, posts: posts});
});

app.get("/edit", (req, res) => {
    // This will be the route for editing blog posts
});

app.put("/edit", (req, res) => {
    // This will be the route for updating blog posts
});

app.delete("/edit", (req, res) => {
    // This will be the route for deleting a blog post
});

app.listen(port, (req, res) => {
    console.log(`Listening on port ${port}.`);
});
