import Note from "../models/Note.js";

/**
 * Get notes for authenticated user
 * - uses req.user.id (set by protect middleware)
 * - returns notes sorted by updatedAt desc
 */
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    return res.json(notes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * Create a new note
 * - only accepts title & content from body
 * - userId always taken from req.user.id
 */
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title required" });
    }

    const note = await Note.create({
      userId: req.user.id,
      title,
      content
    });

    return res.status(201).json(note);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * Update a note
 * - checks existence and ownership
 * - only allows updating specified fields (title, content)
 */
export const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    if (note.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { title, content } = req.body;
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    await note.save();
    return res.json(note);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * Delete a note
 * - checks existence and ownership
 */
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    if (note.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await note.remove();
    return res.json({ message: "Deleted" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
