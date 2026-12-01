const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const JournalEntry = require('../models/JournalEntry');
const app = require('../app');

// These tests stub the Mongoose model, so no database is needed.

test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { status: 'ok' });
});

test('POST /api/analyse rejects an empty entry', async () => {
    const res = await request(app).post('/api/analyse').send({ journalText: '   ' });
    assert.equal(res.status, 400);
});

test('POST /api/analyse rejects a missing or non-string entry', async () => {
    const missing = await request(app).post('/api/analyse').send({});
    assert.equal(missing.status, 400);

    const wrongType = await request(app).post('/api/analyse').send({ journalText: 42 });
    assert.equal(wrongType.status, 400);
});

test('POST /api/analyse rejects an entry that is too long', async () => {
    const res = await request(app).post('/api/analyse').send({ journalText: 'a'.repeat(10001) });
    assert.equal(res.status, 400);
});

test('POST /api/analyse saves and returns the analysis', async (t) => {
    t.mock.method(JournalEntry, 'create', async (doc) => ({
        _id: 'abc123',
        createdAt: new Date('2026-01-01'),
        ...doc
    }));

    const res = await request(app)
        .post('/api/analyse')
        .send({ journalText: 'I am happy today' });

    assert.equal(res.status, 201);
    assert.equal(res.body.id, 'abc123');
    assert.equal(res.body.mood, 'positive');
    assert.ok(res.body.keywords.includes('happy'));
});

test('POST /api/analyse returns 500 if the database fails', async (t) => {
    t.mock.method(JournalEntry, 'create', async () => {
        throw new Error('db down');
    });
    t.mock.method(console, 'error', () => {});

    const res = await request(app).post('/api/analyse').send({ journalText: 'hello' });
    assert.equal(res.status, 500);
});

test('DELETE /api/entries/:id rejects an invalid id', async () => {
    const res = await request(app).delete('/api/entries/undefined');
    assert.equal(res.status, 400);
});

test('DELETE /api/entries/:id returns 404 when the entry does not exist', async (t) => {
    t.mock.method(JournalEntry, 'findByIdAndDelete', async () => null);

    const res = await request(app).delete('/api/entries/507f1f77bcf86cd799439011');
    assert.equal(res.status, 404);
});
