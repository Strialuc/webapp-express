// importiamo la connessione del DB
const connection = require('../data/db');

// funzione di index
function index(req, res) {
    // prepariamo la query
    const sql = 'SELECT * FROM movies';

    // eseguiamo la query!
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        // creo una copia dei risultati con modifica path imgs
        const movies = results.map(movie => {
            return {
                ...movie,
                image: req.imagePath + movie.image
            }
        })

        res.json(movies);
    });

}

// funzione di show
function show(req, res) {
    // recuperiamo id da param dinamico
    const { id } = req.params;

    // prepariamo la query per la richiesta
    const moviesSql = 'SELECT * FROM movies WHERE id = ?';

    const reviewsSql = 'SELECT * FROM reviews WHERE movie_id = ?';

    // chiamata a DB principale per recuperare il libro
    connection.query(moviesSql, [id], (err, movieResults) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        if (movieResults.length === 0) return res.status(404).json({ error: 'Movies not found' });

        // salviamo il risultato in una cost
        const movie = movieResults[0];

        // aggiungo path img dal middleware
        movie.image = req.imagePath + movie.image;


        // chiamata a DB secondaria per recupero reviews del libro
        connection.query(reviewsSql, [id], (err, reviewsResults) => {
            if (err) return res.status(500).json({ error: 'Database query failed' });

            // saviamo le reviews in una cost
            const reviewsArr = reviewsResults;

            // aggiungiamo a oggetto movies la prop per le reviews
            movie.reviews = reviewsArr;

            // ritorniamo il json del libro
            res.json(movie);
        });
    });
}

// funzione per lo store della review
function storeReview(req, res) {

    // recuperiamo id da param dinamico
    const { id } = req.params;

    // recuperiamo le info dal body della req
    const { name, vote, text } = req.body;

    // settiamo Sql di richiesta al DB
    const sql = 'INSERT INTO reviews (text, name, vote, movie_id) VALUES (?, ?, ?, ?)';

    // Eseguiamo la query
    connection.query(sql, [text, name, vote, id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        res.status(201);
        res.json({ message: 'Review added', id: results.insertId });
    });
}


module.exports = { index, show, storeReview }