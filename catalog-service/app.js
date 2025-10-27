const express = require('express');
const app = express();
app.use(express.json());

// In-memory database (for simplicity)
const catalog = new Map();
catalog.set("1", { id: "1", title: "The Hobbit", author: "J.R.R. Tolkien", price: 14.99 });
catalog.set("2", { id: "2", title: "Dune", author: "Frank Herbert", price: 16.99 });

// Endpoint: Get all books
app.get('/books', (req, res) => {
    res.status(200).send(Array.from(catalog.values()));
});

// Endpoint: Get a single book by ID
app.get('/books/:id', (req, res) => {
    const book = catalog.get(req.params.id);
    if (book) {
        res.status(200).send(book);
    } else {
        res.status(404).send({ error: 'Book not found.' });
    }
});

// Endpoint: Add a new book
app.post('/books', (req, res) => {
    const { title, author, price } = req.body;
    if (!title || !author || !price) {
        return res.status(400).send({ error: 'Title, author, and price are required.' });
    }
    const id = String(catalog.size + 1);
    const newBook = { id, title, author, price };
    catalog.set(id, newBook);
    console.log('Added new book:', title);
    res.status(201).send(newBook);
});

// Endpoint: Health check
app.get('/health', (req, res) => {
    res.status(200).send({ status: 'UP' });
});

const port = 5002;
const server = app.listen(port, () => {
    console.log(`Catalog Service listening on port ${port}`);
});

module.exports = { app, server, catalog }; // Export for testing