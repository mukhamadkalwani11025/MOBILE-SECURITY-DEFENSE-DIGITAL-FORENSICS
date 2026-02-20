const express = require ('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost', user: 'root', password: '', database:
    'db_ojeksiber'
});

// MIDDLEWARE FORENSIK (Mencatat Jejak Digital)
app.use((req, res, next) => {
const ip = req.headers['x-forwarded-for'] ||
req.socket.remoteAddress;
const userAgent = req.headers['user-agent'];
const timestamp = new Date().toISOString();

console.log(`[FORENSIC LOG] TIME: ${timestamp} | IP: ${ip} |
DEVICE: ${userAgent} | PATH: ${req.path}`);
next(); // Lanjut ke proses berikutnya
});

// 1. LOGIN TIDAK AMAN (Vulnerable to SQL Injection)

app.post('/api/login-vulnerable', (req, res) => {
  const { username, password } = req.body;

  const query = "SELECT * FROM users WHERE username = '" 
    + username + "' AND password = '" + password + "'";

  console.log("=== QUERY VULNERABLE ===");
  console.log(query); 

  db.query(query, (err, result) => {
    if (result && result.length > 0) {
      res.json({ message: "Login Berhasil (Tidak Aman)" });
    } else {
      res.status(401).json({ message: "Login Gagal" });
    }
  });
});


// 2. LOGIN AMAN (Secure)
app.post('/api/login-secure', (req, res) => {
  const { username, password } = req.body;

  console.log("=== LOGIN SECURE ATTEMPT ===");
  console.log("Username:", username);
  console.log("Password:", password);

  const query = "SELECT * FROM users WHERE username = ? AND password = ?";
  console.log("Query (Prepared Statement):", query);
  console.log("Parameter:", [username, password]);

  db.execute(query, [username, password], (err, result) => {
    if (result && result.length > 0) {
      res.json({ message: "Login Berhasil (Aman)" });
    } else {
      res.status(401).json({ message: "Login Gagal" });
    }
  });
});


// 3. DETEKSI FAKE GPS (Logic Server)
app.post('/api/absen-lokasi', (req, res) => {
const { lat, lng, isMock } = req.body;
const ip = req.socket.remoteAddress;

// Analisis Forensik Sederhana
if (isMock === true) {
console.log(`[ALERT] FAKE GPS DETECTED from IP: ${ip}`);
return res.status(403).json({ message: "DILARANG MENGGUNAKAN TUYUL (Fake GPS)!" });
}

res.json({ message: "Absen Lokasi Berhasil Diterima" });
});

app.listen(3000, () => console.log('Server OjekSiber berjalan di port 3000'));