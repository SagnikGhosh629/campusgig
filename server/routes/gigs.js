const express = require("express");
const Gig = require("../models/Gig");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create a gig (login required)
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, category, budget, deadline } = req.body;

    if (!title || !description || !category || budget === undefined) {
      return res.status(400).json({
        message: "Title, description, category and budget are required",
      });
    }

    const gig = await Gig.create({
      title,
      description,
      category,
      budget,
      deadline,
      postedBy: req.user._id,
    });

    res.status(201).json(gig);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// View all gigs (open to everyone)
router.get("/", async (req, res) => {
  try {
    const gigs = await Gig.find()
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(gigs);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// View one gig
router.get("/:id", async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate(
      "postedBy",
      "name email"
    );

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    res.json(gig);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;