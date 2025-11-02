const { name } = require('ejs');
const express = require('express');
const app = express();
const port = 3000;  

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => {
    res.render('index', {
        name: 'Miftah Apriliandi',
        message: 'Welcome to the Express.js server!'
    });
});

app.get('/:name', (req, res) => {
    const name = req.params.name;
    res.send(`Hi, ${name}! Welcome to the Express.js server ya!`);
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});