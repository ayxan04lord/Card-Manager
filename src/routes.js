const express = require('express');
const router = express.Router();
let cards = require('./data');

// GET /api/cards — bütün kartları qaytar
router.get('/cards', (req, res) => {
    res.json({ success: true, count: cards.length, data: cards });
});

// GET /api/cards/:id — tək kart
router.get('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const card = cards.find(c => c.id === id);

    if (!card) {
        return res.status(404).json({ success: false, message: `ID ${id} olan kart tapılmadı` });
    }

    res.json({ success: true, data: card });
});

// POST /api/cards — yeni kart əlavə et
router.post('/cards', (req, res) => {
    const { holder, number, type, balance } = req.body;

    if (!holder || !number || !type) {
        return res.status(400).json({ success: false, message: 'holder, number və type sahələri mütləqdir' });
    }

    const newCard = {
        id: cards.length > 0 ? Math.max(...cards.map(c => c.id)) + 1 : 1,
        holder,
        number,
        type,
        balance: balance || 0
    };

    cards.push(newCard);
    res.status(201).json({ success: true, data: newCard });
});

// PUT /api/cards/:id — kartı yenilə
router.put('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cards.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ success: false, message: `ID ${id} olan kart tapılmadı` });
    }

    cards[index] = { ...cards[index], ...req.body, id };
    res.json({ success: true, data: cards[index] });
});

// DELETE /api/cards/:id — kartı sil
router.delete('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cards.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ success: false, message: `ID ${id} olan kart tapılmadı` });
    }

    const deleted = cards.splice(index, 1)[0];
    res.json({ success: true, message: 'Kart silindi', data: deleted });
});

module.exports = router;
