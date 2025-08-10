
const Note = require('../models/Note');

exports.createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const note = new Note({
      title,
      content: content || '',
      user: req.user.id
    });
    await note.save();

    res.status(201).json({ message: 'Note created', note });
  } catch (err) {
    next(err);
  }
};

exports.getNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort('-createdAt');
    res.json({ notes });
  } catch (err) {
    next(err);
  }
};

exports.deleteNote = async (req, res, next) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);
    if (!note) return res.status(404).json({ message: 'Note not found' });

    if (note.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    await note.remove();
    res.json({ message: 'Note deleted', noteId });
  } catch (err) {
    next(err);
  }
};

