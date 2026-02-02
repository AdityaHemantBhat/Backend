const express = require("express");
const router = express.Router();
const Note = require("../models/notes.model");

router.post("/", async (req, res) => {
  const { title, description } = req.body;
  try {
    const newNote = await Note.create({ title, description });
    res.status(201).json({
      Message: "Note Created Successfully",
      success: true,
      note: newNote,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      success: false,
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json({
      message: "Notes Fetched Successfully",
      success: true,
      note: notes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      success: false,
      error: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    await Note.findByIdAndDelete(id);
    res.status(200).json({
      message: "Note Deleted Successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      success: false,
      error: error.message,
    });
  }
});

router.patch("/:id", async (req, res) => {
  const id = req.params.id;
  const { description } = req.body;
  try {
    await Note.findByIdAndUpdate(id, { description });
    res.status(200).json({
      message: "Note Updated Successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
