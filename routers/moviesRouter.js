// importiamo parte di express
const express = require('express');
// utilizziamo parte di express per gestire le rotte
const router = express.Router();

// importiamo relativo controller
const moviesController = require('../controllers/moviesController');

// definiamo le rotte

// rotta di index
router.get('/', moviesController.index);

// rotta di show
router.get('/:id', moviesController.show);

// rotta di create recensione
router.post('/:id/reviews', moviesController.storeReview);

module.exports = router;