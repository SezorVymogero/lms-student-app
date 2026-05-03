const model = require('../models/studentModel');

exports.getStudents = async (req, res) => {
  try {
    const data = await model.getAll();
    res.json(data.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const data = await model.getById(req.params.id);

    if (!data.rows[0]) {
      return res.json({});
    }

    res.json(data.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const { name, email, course } = req.body;

    const data = await model.create(name, email, course);

    res.json(data.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { name, email, course } = req.body;

    const data = await model.update(
      req.params.id,
      name,
      email,
      course
    );

    if (!data.rows[0]) {
      return res.json({});
    }

    res.json(data.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await model.delete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};