const Note = require('../models/Note');
const mongoose = require("mongoose");

exports.getNotes = async (req, res) => {
    try {
        const keyword = req.query.search
            ? {
                title: { $regex: req.query.search, $options: "i" }
        }
        : {};
        
        const page = parseInt(req.query.page) || 1;
        const limit = 5;

        const notes = await Note.find({
            user: new mongoose.Types.ObjectId(req.user.id),
            ...keyword
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 });
        

        res.json({
            success: true,
            count: notes.length,
            page,
            data: notes
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(401).json({ message: "All fields are required" });
        }

        const newNote = new Note({
            title,
            content,
            user: req.user.id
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
        const note = await Note.findById(req.params.id);

         if (!note) {
            return res.status(404).json({ message: "Note not found" });
         }

        if (note.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocumet: "after" }
        );

        res.json({
            success: true,
            data: updatedNote
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(
            req.params.id
        );

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        if (note.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized" });
        }

        await note.deleteOne();

        res.json({ message: "Note deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};