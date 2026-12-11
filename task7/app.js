require("dotenv").config();

const express = require("express");
const axios = require("axios");
const rateLimit = require("express-rate-limit");

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Rate Limiter
const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 10,
    message: "Too many requests. Please try again later."
});

app.use(limiter);

// Home Page
app.get("/", (req, res) => {
    res.render("index", { weather: null, error: null });
});

// Search Weather
app.post("/weather", async (req, res) => {

    const city = req.body.city;

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`;

        const response = await axios.get(url);

        res.render("index", {
            weather: response.data,
            error: null
        });

    } catch (err) {

    console.log("ERROR:");
    console.log(err.response ? err.response.data : err.message);

    res.render("index", {
        weather: null,
        error: "City not found!"
    });

}

    }

);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});