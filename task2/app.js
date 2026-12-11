const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 5000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

let users = [];

app.get("/", (req, res) => {
    res.render("index", {
        message: "",
        error: ""
    });
});

app.post("/submit", (req, res) => {
    const { fullname, email, password, age } = req.body;

    if (!fullname || !email || !password || !age) {
        return res.render("index", {
            error: "All fields are required!",
            message: ""
        });
    }

    if (password.length < 6) {
        return res.render("index", {
            error: "Password must be at least 6 characters!",
            message: ""
        });
    }

    users.push({
        fullname,
        email,
        password,
        age
    });

    console.log(users);

    res.render("index", {
        message: "Form submitted successfully 👍",
        error: ""
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});