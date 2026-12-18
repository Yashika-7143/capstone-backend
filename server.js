    const express = require("express");
    const mongoose = require("mongoose");
    const cors = require("cors");
    const authRoutes = require("./routes/auth");
    const studyTaskRoutes = require("./routes/studyTasks");
    require("dotenv").config();

    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use("/api/auth", authRoutes);
    app.use("/api/study-tasks", studyTaskRoutes);

    const PORT = 5001;

    app.get("/", (req, res) => {
        res.send("Smart Study Planner API is running.");
    });

    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("MongoDB connected successfully");

            app.listen(PORT, () => {
                console.log("Server is running on http://localhost:" + PORT);
            });
        })
        .catch((error) => {
            console.log("MongoDB connection failed:", error.message);
        });