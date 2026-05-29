// ── server.js — Render/Railway bot server ──
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const PORT = process.env.PORT || 8000;

require('events').EventEmitter.defaultMaxListeners = 500;

__path = process.cwd();

const pairRouter = require('./pair');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Pair API + endpoints
app.use('/code', pairRouter);

// Serve pair web page at /pair
app.get('/pair', (req, res) => res.sendFile(__path + '/public/index.html'));

// Home
app.get('/', (req, res) => res.sendFile(__path + '/main.html'));

app.listen(PORT, () => {
  console.log(`\n✅ FREE SC MINI running on port ${PORT}\n`);
});

module.exports = app;
