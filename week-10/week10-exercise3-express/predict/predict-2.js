// Student name: write your name here
// Puzzle 2: this program is started in one terminal and, while it is still running, in a second one.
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
