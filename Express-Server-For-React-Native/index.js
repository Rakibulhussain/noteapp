
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Note = require("./models/Notes"); // Ensure this file exports Mongoose model correctly
const User = require("./models/User"); // add this


const app = express();
const PORT = 4000;


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Confirm MONGO_URI is loaded


const MONGO_URI="mongodb+srv://rakibulhussain1100:rakibulhussain1100@cluster0.yv7og8v.mongodb.net/react_native_notes_app?"
// Connect to MongoDB

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Database Connected"))
  .catch((error) => console.error("Connection Error", error));

// Routes

// CREATE Note
app.post("/addNote", async (req, res) => {
  const { title, note } = req.body;
  try {
    const newNote = new Note({ title, note });
    await newNote.save();
    const allNotes = await Note.find({});
    res.json(allNotes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add note" });
  }
});

// READ all Notes
app.get("/notes", async (req, res) => {
  try {
    const allNotes = await Note.find({});
    res.json(allNotes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// READ one Note by ID
app.get("/oneNote/:id", async (req, res) => {
  try {
    const oneNote = await Note.findById(req.params.id);
    if (!oneNote) return res.status(404).json({ error: "Note not found" });
    res.json(oneNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch note" });
  }
});

// UPDATE Note by ID
app.put("/update/:id", async (req, res) => {
  const { title, note } = req.body;
  try {
    if (!title || !note) {
      return res.status(400).json({ error: "Title and note are required" });
    }
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, note },
      { new: true }
    );
    if (!updatedNote) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note updated", note: updatedNote });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update note" });
  }
});
// USER REGISTRATION
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = new User({ username, password });
    await user.save();
    res.status(201).json({ message: "User registered" });
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).json({ error: "Username already exists" });
    } else {
      res.status(500).json({ error: "Registration failed" });
    }
  }
});

// USER LOGIN
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    // In production, return a JWT or session token here
    res.json({ message: "Login successful", user: { username } });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// DELETE Note by ID
app.delete("/delete/:id", async (req, res) => {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);
    if (!deleteNote) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete note" });
  }
});




// Start server
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});

module.exports = app;
