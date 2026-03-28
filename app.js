const express = require('express');

const app = express();

// Middleware to parse JSON data from request body
app.use(express.json());

// Sample data (array of books)
let books = [
    { id: 1, title: 'The Great Gatsby' },
    { id: 2, title: 'To Kill a Mockingbird' },
];


// ================== ROUTES ================== //

// 🔹 Intro route (just to check API is working)
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Book API' });
});


// 🔹 Get all books
app.get('/get', (req, res) => {
    res.json(books);
});


// 🔹 Get a single book by ID
app.get('/get/:id', (req, res) => {

    // Convert id from string → number
    const id = Number(req.params.id);

    // Find book in array
    const book = books.find(item => item.id === id);

    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({
            message: 'Book not found! Please try another ID'
        });
    }
});


// 🔹 Add a new book
app.post('/add', (req, res) => {

    // Check if body exists and title is provided
    if (!req.body || !req.body.title) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    // Create new book object
    const newBook = {
        id: books.length + 1,   // simple ID generation
        title: req.body.title   // take title from request
    };

    // Add book to array
    books.push(newBook);

    res.status(201).json({
        message: "New book added successfully",
        data: newBook
    });
});


// 🔹 Update a book
app.put('/update/:id', (req, res) => {

    // Convert id to number
    const id = Number(req.params.id);

    // Find book
    const findCurrentBook = books.find(book => book.id === id);

    // If book not found
    if (!findCurrentBook) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    // Check request body
    if (!req.body || !req.body.title) {
        return res.status(400).json({
            message: "Title is required to update"
        });
    }

    // Update book title
    findCurrentBook.title = req.body.title;

    res.status(200).json({
        message: `Book with ID ${id} updated successfully`,
        data: findCurrentBook
    });
});


// 🔹 Delete a book
app.delete('/delete/:id', (req, res) => {

    // Convert id to number
    const id = Number(req.params.id);

    // Find index of book
    const index = books.findIndex(item => item.id === id);

    if (index !== -1) {

        // Remove book from array
        const deletedBook = books.splice(index, 1);

        res.status(200).json({
            message: "Book deleted successfully",
            data: deletedBook[0]
        });

    } else {
        res.status(404).json({
            message: "Book not found"
        });
    }
});


// ================== SERVER ================== //

const port = 3000;

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});