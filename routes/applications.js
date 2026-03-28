const express = require('express');
const router = express.Router();

let users = []; // temporary storage

// CREATE
router.post('/', (req, res) => {
    const user = req.body;
    users.push(user);
    res.status(201).json({ message: 'User created', user });
});

// READ (all)
router.get('/', (req, res) => {
    res.json(users);
});

// READ (single)
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    user ? res.json(user) : res.status(404).json({ error: 'User not found' });
});

// UPDATE
router.put('/:id', (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);
    if (index !== -1) {
        users[index] = req.body;
        res.json({ message: 'User updated', user: users[index] });
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// DELETE
router.delete('/:id', (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);
    if (index !== -1) {
        users.splice(index, 1);
        res.json({ message: 'User deleted' });
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

module.exports = router;