import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/create", (req, res) => {
    // This will be the route for creating blog posts
});

app.post("/create", (req, res) => {
    // This will be the route for posting blog posts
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
