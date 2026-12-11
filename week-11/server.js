import express from 'express';
import mysql from 'mysql2';

const app = express();
const port = Number(process.env.PORT || 3000);
app.set('view engine', 'ejs');
app.use(express.static('public'));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

app.get('/', (req, res) => res.redirect('/plants'));

app.get('/plants', (req, res) => {
  pool.query('SELECT id, name, price FROM plants ORDER BY name', (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).send('Could not read the stock. Check the server terminal.');
    }
    // Each returned row supplies one item for the stock page.
    res.render('plants', { plants: rows });
  });
});

app.get('/plant', (req, res) => {
  const sql = 'SELECT id, name, price FROM plants WHERE id = ?';
  // Supply the selected ID as one value for the SQL placeholder.
  const values = [req.query.id];
  pool.query(sql, values, (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).send('Could not read the stock. Check the server terminal.');
    }
    if (rows.length === 0) {
      return res.status(404).send('Plant not found.');
    }
    res.render('plant', { plant: rows[0] });
  });
});

app.listen(port, '127.0.0.1', (err) => {
  if (err) {
    console.error(err.message);
    return;
  }
  console.log(`Open http://127.0.0.1:${port}/plants`);
});
