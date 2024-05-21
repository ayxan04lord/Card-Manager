const express = require('express');
const app = express();
const port = 3000;

const cards = [
    { id: 1, number: '1111-2222-3333-4444' },
    { id: 2, number: '5555-6666-7777-8888' },
    { id: 3, number: '9999-0000-1111-2222' },
    { id: 4, number: '3333-4444-5555-6666' },
    { id: 5, number: '7777-8888-9999-0000' }
];

// /card/:id endpoint-i tərtib edirik
app.get('/card/:id', (req, res) => {
    const cardId = parseInt(req.params.id);
    const card = cards.find(c => c.id === cardId);

    if (card) {
        res.json({ number: card.number });
    } else {
        res.status(404).send('Card not found');
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
