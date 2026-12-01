const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const JournalEntry = require('./models/JournalEntry');
const { analyseText } = require('./analysis');

const MAX_ENTRY_LENGTH = 10000;

const app = express();

// Restrict cross-origin requests to the frontend when CLIENT_ORIGIN is set
app.use(cors(process.env.CLIENT_ORIGIN ? { origin: process.env.CLIENT_ORIGIN } : {}));
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
    res.send('InnerNote backend is running');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.post('/api/analyse', async (req, res) => {
    const { journalText } = req.body ?? {};

    if (typeof journalText !== 'string' || journalText.trim() === '') {
        return res.status(400).json({ message: 'journalText must be a non-empty string' });
    }

    if (journalText.length > MAX_ENTRY_LENGTH) {
        return res.status(400).json({
            message: `Entries must be ${MAX_ENTRY_LENGTH} characters or fewer`
        });
    }

    try {
        const { mood, score, keywords } = analyseText(journalText);

        const savedEntry = await JournalEntry.create({
            text: journalText,
            mood,
            score,
            keywords
        });

        res.status(201).json({
            id: savedEntry._id,
            mood: savedEntry.mood,
            score: savedEntry.score,
            keywords: savedEntry.keywords,
            createdAt: savedEntry.createdAt
        });
    } catch (error) {
        console.error('Error saving journal entry:', error);
        res.status(500).json({ message: 'Could not save journal entry' });
    }
});

app.get('/api/entries', async (req, res) => {
    try {
        const entries = await JournalEntry.find().sort({ createdAt: -1 });
        res.json(entries);
    } catch (error) {
        console.error('Error fetching journal entries:', error);
        res.status(500).json({ message: 'Could not fetch journal entries' });
    }
});

app.delete('/api/entries/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid entry id' });
    }

    try {
        const deletedEntry = await JournalEntry.findByIdAndDelete(req.params.id);

        if (!deletedEntry) {
            return res.status(404).json({ message: 'Entry not found' });
        }

        res.json({ message: 'Entry deleted successfully' });
    } catch (error) {
        console.error('Error deleting journal entry:', error);
        res.status(500).json({ message: 'Could not delete journal entry' });
    }
});

module.exports = app;
