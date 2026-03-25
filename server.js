const express = require('express');
const db = require('./config/db.config');
const indexRoute = require('./routes/bookRoutes');
const port = 2200;

db();

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});

app.use('/', indexRoute);
