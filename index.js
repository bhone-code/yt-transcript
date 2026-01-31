const express = require('express');
const { YoutubeTranscript } = require('youtube-transcript');
const app = express();

app.get('/transcript', async (req, res) => {
    try {
        const videoId = req.query.video_id;
        const lang = req.query.lang || 'en';
        const transcript = await YoutubeTranscript.fetchTranscript(videoId, { lang });
        res.json(transcript);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(process.env.PORT || 3000);

