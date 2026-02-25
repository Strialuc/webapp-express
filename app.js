// importo express nel file 

const express = require("express");
const app = express();
const port = process.env.PORT;

// importiamo middleware cors
const cors = require("cors");

// middleware per il CORS
app.use(cors({
    origin: 'http://localhost:5173'
}));


// import del router dei film
const moviesRouter = require('./routers/moviesRouter');

//registro body parser per json
app.use(express.json());

// import del middelware di gestione errore interno 500
const handleErrors = require("./middlewares/handleErrors");

// import del middelware di gestione di rotta inesistente
const notFound = require("./middlewares/notFound");

// import del middelware di gestione di path imgs
const imagePathMiddleware = require("./middlewares/imagePath");


// attivazioone middelware di gestione di path imgs
app.use(imagePathMiddleware);

//assets statici di expressjs (middleware)

app.use(express.static('public'));

//rotta path "home"

app.get('/api', (req, res) => {
    res.send("<h1>Rotta home della nostra app di film</h1>")
});

// rotte relative al router dei film
app.use('/api/movies', moviesRouter);

// registriamo middelware di gestione err 500
app.use(handleErrors);

// registriamo middelware di gestione rotta inesistente
app.use(notFound);



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})