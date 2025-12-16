const express = require('express');
const router = express.Router();

const MenuItem = require('../models/MenuItem');

router.post('/', async (req, res) => {
  try {
    const newMenuItem = new MenuItem(req.body);
    const response = await newMenuItem.save();
    res.status(201).json(response);
  } catch (error) {
      console.log(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await MenuItem.find();
    res.status(200).json(data);
  } catch (error) {
      console.log(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



module.exports = router;
