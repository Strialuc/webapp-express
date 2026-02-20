// importo express nel file 

const express = require("express");
const app = express();
const port = process.env.PORT;

// import del router dei film
const moviesRouter = require('./routers/moviesRouter');

//registro body parser per json
app.use(express.json());

// //importo istanza rotte
// const rottePosts = require('./routes/posts');

// import del middelware di gestione errore interno 500
const handleErrors = require("./middlewares/handleErrors");

// import del middelware di gestione di rotta inesistente
const notFound = require("./middlewares/notFound");


//assets statici di expressjs (middleware)

app.use(express.static('public'));

//rotta path "home"

app.get('/api', (req, res) => {
    res.send("<h1>Rotta home della nostra app di film</h1>")
});

// rotte relative al router dei libri
app.use('/api/movies', moviesRouter);

// registriamo middelware di gestione err 500
app.use(handleErrors);

// registriamo middelware di gestione rotta inesistente
app.use(notFound);



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})