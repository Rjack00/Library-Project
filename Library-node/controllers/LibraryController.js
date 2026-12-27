var express = require('express');
var mongoose = require('mongoose');
var bodyParser = require('body-parser');
var Library = require('../Library');

var router = express.Router();

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// CREATES A NEW BOOK IN LIBRARY
router.post('/', async function (req, res) {
    try {
        const book = await Library.create({
        title : req.body.title,
        author : req.body.author,
        publishDate : Date.now(),
        numberOfPages : req.body.numberOfPages,
        cover : req.body.cover
        });

        res.status(201).send(book);

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).send("Invalid book data.");
        }
        console.error("Error creating book: ", error);
        res.status(500).send("There was a problem adding the book.");
    }
});

// RETURNS ALL BOOKS IN THE DATABASE
router.get('/', async function (req, res) {
    try {
        const books = await Library.find({});

        res.status(200).send(books);

    } catch (error) {
        console.error("Error retrieving books: ", error);
        res.status(500).send("There was a problem finding books in library.");
    }
});

// GETS SINGLE BOOK FROM DB
router.get('/:id', async function (req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).send("Invalid book ID.");
    }

    try {
        const book = await Library.findById(req.params.id);

        if (!book) {
            return res.status(404).send("No book found.");
        }

        res.status(200).send(book);

    } catch (error) {
        console.error("Error retrieving book: ", error);
        res.status(500).send("There was a problem finding book.");
    }
});

// DELETES A BOOK FROM THE DATABASE
router.delete('/:id', async function (req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).send("Invalid book ID.");
    }
    
    try{
        const book = await Library.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).send("No book found.");
        }

        res.status(200).send(book);

    } catch(error) {
        console.error("Error deleting book: ", error);
        res.status(500).send("There was a problem deleting the book.")
    }
});

// UPDATES A SINGLE BOOK IN THE DATABASE
router.put('/:id', async function (req, res) {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).send("Invalid book ID.");
    }
    
    try {
        const book = await Library.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).send("No book found.");
        }

        res.status(200).send(book);

    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).send("Invalid book data.");
        }

        console.error("Error updating book: ", error);
        res.status(500).send("There was a problem updating the book.");
    }
});

module.exports = router;
