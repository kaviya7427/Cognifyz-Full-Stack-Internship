const express = require("express");
const morgan = require("morgan");
const cron = require("node-cron");
const notesRoute = require("./routes/notes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/notes", notesRoute);

cron.schedule("* * * * *", () => {
    console.log("Background Task Running...");
});

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Task 8 Server Running Successfully");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});