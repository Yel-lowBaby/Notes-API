const express = require("express");
const router = express.Router();

const {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

router.get('/', getNotes);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

const auth = require('../middleware/authMiddleware');


router.get('/', auth, getNotes);
router.post('/', auth, createNote);
router.put('/', auth, updateNote);
router.delete('/', auth, deleteNote);

module.exports = router;