const express = require('express');
const path = require('path');
const chatHandler = require('./api/chat');

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname)));

app.all('/api/chat', (req, res) => chatHandler(req, res));

const PORT = process.env.PORT || 7860;
app.listen(PORT, '0.0.0.0', () => console.log(`Truth-AI running on port ${PORT}`));
