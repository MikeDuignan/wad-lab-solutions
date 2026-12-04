// Student name: write your name here
// Puzzle 3: where is the terminal when Node starts?
// The public folder holds: index.html, contact.html, styles.css and images/ (ferns.svg, cacti.svg, herbs.svg).
import express from 'express';

const app = express();
const port = 3000;

app.use(express.static('public'));

app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Seaview Plants is running at http://localhost:${port}`);
});
