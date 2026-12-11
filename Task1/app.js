const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 5000;

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index", { message: "" });
});

app.post("/submit", (req, res) => {
    res.render("index", {
        message: "Form submitted successfully 👍"
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});