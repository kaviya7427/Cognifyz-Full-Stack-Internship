const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/User");
const auth = require("../middleware/auth");

// Home
router.get("/", (req, res) => {
    res.redirect("/login");
});

// Register Page
router.get("/register", (req, res) => {
    res.render("register");
});

// Login Page
router.get("/login", (req, res) => {
    res.render("login");
});

// Register User
router.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.redirect("/login");

    }
        catch (err) {

    console.log(err);

    res.send(err.message);

    }

});

// Login User
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Invalid Email");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Invalid Password");
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.cookie("token", token);

        res.redirect("/dashboard");

    } catch (err) {

    console.log(err);

    res.send(err.message);

}

});

// Dashboard
router.get("/dashboard", auth, async (req, res) => {

    const user = await User.findById(req.user.id);

    res.render("dashboard", { user });

});

// Logout
router.get("/logout", (req, res) => {

    res.clearCookie("token");

    res.redirect("/login");

});

module.exports = router;