const mongoose = require('mongoose');

const main = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/BookStore');
        console.log('DB Connection OK');
    } catch (error) {
        console.log('\n Initial Connection Error \n ======================== \n', error);
    }
};

module.exports = main;
