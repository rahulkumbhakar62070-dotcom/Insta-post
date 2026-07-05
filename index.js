const express = require("express");
const app = express();
const path = require("path");
const uuidv4 = require("uuidv4");
const { uuid } = require('uuidv4');
const methodOverride = require('method-override');
const port = 8080;

let posts = [
   {
      id: uuidv4(),
      username: "Rahul Kumar",
      img: "https://codevidhya.com/wp-content/uploads/2021/10/Coding-in-the-Future-Relevance-and-Predictions.png",
      content: "This is my first post in insta",
      like: "❤️456",
      comment: "💬200"
   },
   {
      id: uuidv4(),
      username: "Misha Kumari",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpjFqyLpksB3I2d8ugeSctQ7SBTX-hw5-ovQ&s",
      content: "This is my latest post",
      like: "❤️234",
      comment: "💬45"
   },
   {
      id: uuidv4(),
      username: "Kamakshi Gupta",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVrX-uBl_o5a7MtHCsQZQYjWqTpBYY7qDkkg&s",
      content: "coding lover",
      like: "❤️ 123",
      comment: "💬50"

   }

];

app.use(express.urlencoded({ extended: true }));
// override with POST having ?_method=PATCH
app.use(methodOverride('_method'))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/posts", (req, res) => {
   res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
   res.render("new.ejs");
});

app.post("/posts", (req, res) => {
   let { username, content } = req.body;
   let id = uuidv4();
   posts.push({ id, username, content });
   res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
   let { id } = req.params;
   let post = posts.find((p) => id === p.id);
   res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
   let { id } = req.params;
   let newConent = req.body.content;
   let post = posts.find((p) => id === p.id);
   post.content = newConent;
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
let { id } = req.params;
 posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

app.listen(port, () => {
   console.log(`listening port on ${port}`);
});