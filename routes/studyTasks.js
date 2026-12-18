const express = require("express");
const StudyTask = require("../models/StudyTask");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
    try {
        const { title, subject, studyDate, duration, reminderTime } = req.body;

        if (!title || !subject || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "All study task fields are required."
            });
        }

        const task = new StudyTask({
            title,
            subject,
            studyDate,
            duration,
            reminderTime,
            user: req.user.id
        });

        await task.save();

        res.status(201).json({
            message: "Study task created successfully.",
            task
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create study task."
        });
    }
});
router.get("/", protect, async (req, res) => {
    try {
        const tasks = await StudyTask.find({
            user: req.user.id
        });

        return res.status(200).json({
            message: "Study tasks fetched successfully.",
            tasks
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch study tasks."
        });
    }
});

// Get a single study task
router.get("/:id", protect, async (req, res) => {
    try {
        const task = await StudyTask.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Study task not found."
            });
        }

        return res.status(200).json({
            message: "Study task fetched successfully.",
            task
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch study task."
        });
    }
});

// Update a study task
router.put("/:id", protect, async (req, res) => {
    try {
        const { title, subject, status } = req.body;

        const task = await StudyTask.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Study task not found."
            });
        }

        if (title !== undefined) task.title = title;
        if (subject !== undefined) task.subject = subject;
        if (status !== undefined) task.status = status;

        await task.save();

        return res.status(200).json({
            message: "Study task updated successfully.",
            task
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update study task."
        });
    }
});

// Delete a study task
router.delete("/:id", protect, async (req, res) => {
    try {
        const task = await StudyTask.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Study task not found."
            });
        }

        return res.status(200).json({
            message: "Study task deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete study task."
        });
    }
});

module.exports = router;