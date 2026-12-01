const Sentiment = require('sentiment');

const sentiment = new Sentiment();

/**
 * Run sentiment analysis on a journal entry.
 * Returns the mood label, the raw AFINN score and the words that drove it,
 * so the result can be shown transparently to the user.
 */
function analyseText(text) {
    const result = sentiment.analyze(text);

    let mood = 'neutral';
    if (result.score > 0) {
        mood = 'positive';
    } else if (result.score < 0) {
        mood = 'negative';
    }

    return {
        mood,
        score: result.score,
        keywords: result.words
    };
}

module.exports = { analyseText };
