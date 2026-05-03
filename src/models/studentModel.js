const pool = require('../config/db');

exports.getAll = async () => {
  try {
    return await pool.query('SELECT * FROM students ORDER BY id ASC');
  } catch (err) {
    throw err;
  }
};

exports.getById = async (id) => {
  try {
    return await pool.query(
      'SELECT * FROM students WHERE id=$1',
      [id]
    );
  } catch (err) {
    throw err;
  }
};

exports.create = async (name, email, course) => {
  try {
    return await pool.query(
      'INSERT INTO students(name,email,course) VALUES($1,$2,$3) RETURNING *',
      [name, email, course]
    );
  } catch (err) {
    throw err;
  }
};

exports.update = async (id, name, email, course) => {
  try {
    return await pool.query(
      'UPDATE students SET name=$1,email=$2,course=$3 WHERE id=$4 RETURNING *',
      [name, email, course, id]
    );
  } catch (err) {
    throw err;
  }
};

exports.delete = async (id) => {
  try {
    return await pool.query(
      'DELETE FROM students WHERE id=$1 RETURNING *',
      [id]
    );
  } catch (err) {
    throw err;
  }
};