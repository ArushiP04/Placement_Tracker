const express = require("express");
const router = express.Router();
const Placement = require("../models/Placement");
const auth = require("../middleware/auth");

// ================= CREATE =================
router.post("/", auth, async (req, res) => {
  try {
    const {
      name,
      company,
      role,
      package,
      year,
      interviews,
      stagesCleared,
      currentStage,
      message
    } = req.body;

    const placement = new Placement({
      name,
      company,
      role,
      package,
      year,
      interviews: Number(interviews) || 0,
      stagesCleared: Number(stagesCleared) || 0,
      currentStage: currentStage || "Applied",
      message,

      user: req.user   // 🔥 link to logged-in user
    });

    const savedPlacement = await placement.save();
    res.json(savedPlacement);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================= GET =================
router.get("/", auth, async (req, res) => {
  try {
    const { company, year } = req.query;

    let filter = {
      user: req.user   // 🔥 only this user's data
    };

    if (company) {
      filter.company = company;
    }

    if (year) {
      filter.year = year;
    }

    const placements = await Placement.find(filter);
    res.json(placements);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================= UPDATE =================
router.put("/:id", auth, async (req, res) => {
  try {

    const updatedPlacement = await Placement.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user   // 🔥 security: only owner can update
      },
      req.body,
      { new: true }
    );

    if (!updatedPlacement) {
      return res.status(404).json({ message: "Placement not found or unauthorized" });
    }

    res.json(updatedPlacement);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ================= DELETE =================
router.delete("/:id", auth, async (req, res) => {
  try {

    const deletedPlacement = await Placement.findOneAndDelete({
      _id: req.params.id,
      user: req.user   // 🔥 security: only owner can delete
    });

    if (!deletedPlacement) {
      return res.status(404).json({ message: "Placement not found or unauthorized" });
    }

    res.json({ message: "Placement deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;