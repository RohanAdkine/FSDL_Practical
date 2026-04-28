const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://127.0.0.1:27017/studentDB"
);

const Student = mongoose.model(
    "Student",
    {
        name: String,
        roll: String,
        branch: String
    }
);

app.post("/addStudent", async (req, res) => {
    await Student.create(req.body);

    res.send("Saved");
});

app.get("/students", async (req, res) => {
    let data = await Student.find();

    res.json(data);
});

app.listen(5000);