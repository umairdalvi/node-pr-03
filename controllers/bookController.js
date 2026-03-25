const Book = require('../models/bookModel');

const displayBooks = async (req, res) => {
    const books = await Book.find();
    res.render('index', { books });
};

const addBook = (req, res) => {
    res.render('addBook', { book: null });
};

const createBook = async (req, res) => {
    await Book.create(req.body);
    res.redirect('/');
};

const editBook = async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render('addBook', { book });
};

const updateBook = async (req, res) => {
    const { name, author, genre, isbn, price } = req.body;
    await Book.findByIdAndUpdate(req.params.id, {
        name,
        author,
        genre,
        isbn,
        price
    });
    res.redirect('/');
};

const deleteBook = async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/');
};

module.exports = { displayBooks, addBook, createBook, editBook, updateBook, deleteBook };
