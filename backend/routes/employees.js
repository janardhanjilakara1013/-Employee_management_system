const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all employees
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM employees ORDER BY created_at DESC');
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching employees'
    });
  }
});

// POST add new employee
router.post('/', async (req, res) => {
  const { name, email, department } = req.body;

  if (!name || !email || !department) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO employees (name, email, department) VALUES (?, ?, ?)',
      [name, email, department]
    );

    res.json({
      success: true,
      message: 'Employee added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding employee:', error);
    res.status(500).json({
      success: false,
      message: error.code === 'ER_DUP_ENTRY' ? 'Email already exists' : 'Error adding employee'
    });
  }
});

// GET mock employees from JSONPlaceholder
router.get('/mock', async (req, res) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    res.json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error('Error fetching mock data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching mock data'
    });
  }
});

module.exports = router;
