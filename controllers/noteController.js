const Note = require('../models/Note');

exports.getNotes = async (req, res) => {
    try {
    const notes = await Note.find({ user: req.user });
    res.json({
        success: true, 
        data: notes
    });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};

exports.createNote = async (req, res) => {
  try {
    console.log("USER:", req.user);

    // 🔥 TEMPORARY SAFETY
    if (!req.user || !req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const { title, content } = req.body;

    const newNote = new Note({
      title,
      content,
      user: req.user
    });

    await newNote.save();

    res.status(201).json(newNote);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
 
exports.updateNote = async (req, res) => {
   try {
    const id = req.params.id;
    const note = await Note.findOneAndUpdate(
       { _id: req.params.id, user: req.user.id },
        req.body,
        { new: true }
    );

    if (!note) {
        return res.status(404).json({ message: "Note not found"});
    }

    res.json({
        success: true,
        data: note
   });
    } catch (error) {
         res.status(500).json({ message: error.message});
}
};

exports.deleteNote = async (req, res) => {
   try {
    const id = req.params.id;

    const note = await Note.findOneAndDelete({
        _id: req.params.id,
        user: re.user.id
    });

    if (!note) {
        return res.status(404).json({ message: "Note not found"});
    }

    res.json({ message: "Note deleted successfully"});
   } catch (error) {
     res.status(500).json({ message: error.message});
}
};