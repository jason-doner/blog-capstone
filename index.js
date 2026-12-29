import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

var titles = [];
var posts = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.get("/edit", (req, res) => {
    let currIndex = req.query.postIndex;
    res.render("create.ejs", {title: titles[currIndex], post: posts[currIndex], postIndex: currIndex});
});

app.post("/", (req, res) => {
    let postTitle = req.body["title"];
    let postBody = req.body["body"];
    let postIndex = req.body["postIndex"];
    if (postIndex == -1) {
        titles.push(postTitle);
        posts.push(postBody);
    } else {
        titles[postIndex] = postTitle;
        posts[postIndex] = postBody; 
    }
    res.render("index.ejs", {titles: titles, posts: posts});
});

app.get("/delete", (req, res) => {
    let index = req.query.postIndex;
    titles.splice(index, 1);
    posts.splice(index, 1);
    res.render("index.ejs", {titles: titles, posts: posts});
});

app.listen(port, (req, res) => {
    console.log(`Listening on port ${port}.`);
});
