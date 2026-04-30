const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Database boongan (nanti bisa lo ganti ke MongoDB/PostgreSQL)
let leaderboard = [
  { wallet: "7xW2...a9s", score: 85, rank: 1 },
  { wallet: "3mP1...z8k", score: 72, rank: 2 },
];

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

app.post('/api/save-score', (req, res) => {
  const { wallet, score } = req.body;
  leaderboard.push({ wallet, score, rank: leaderboard.length + 1 });
  leaderboard.sort((a, b) => b.score - a.score); // Urutin skor tertinggi
  res.status(200).send({ message: "Skor Berhasil Disimpan!" });
});

app.listen(5000, () => console.log('Backend Jalan di Port 5000 🚀'));