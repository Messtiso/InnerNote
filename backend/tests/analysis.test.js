const test = require('node:test');
const assert = require('node:assert/strict');
const { analyseText } = require('../analysis');

test('classifies a positive entry', () => {
    const result = analyseText('Today was a great day and I feel happy');
    assert.equal(result.mood, 'positive');
    assert.ok(result.score > 0);
    assert.ok(result.keywords.includes('happy'));
});

test('classifies a negative entry', () => {
    const result = analyseText('I feel sad and tired, everything went wrong');
    assert.equal(result.mood, 'negative');
    assert.ok(result.score < 0);
});

test('classifies an entry with no sentiment words as neutral', () => {
    const result = analyseText('I walked to the shop and bought bread');
    assert.equal(result.mood, 'neutral');
    assert.equal(result.score, 0);
    assert.deepEqual(result.keywords, []);
});
