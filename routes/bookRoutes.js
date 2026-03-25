const express = require('express');
const {
    displayBooks,
    addBook,
    createBook,
    editBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

const router = express.Router();

router.get('/', displayBooks);
router.get('/addBook', addBook);
router.post('/createBook', createBook);
router.get('/editBook/:id', editBook);
router.post('/updateBook/:id', updateBook);
router.post('/deleteBook/:id', deleteBook);

module.exports = router;
