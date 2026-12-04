// Student name: write your name here
// Puzzle 4: what does /check answer for each address?
import express from 'express';

const app = express();
const port = 3000;

// Compare the id from the address in three ways.
app.get('/check', (req, res) => {
  const id = req.query.id;
  res.send(`${id === 2} ${Number(id) === 2} ${typeof id}`);
});

// Anything else gets a friendly 404 page. Keep this last.
app.use((req, res) => {
  res.status(404).send(page('Page not found', `
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist.</p>
      <p><a href="/">Back to the home page</a></p>`));
});

// Start listening for requests on the port.
app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Seaview Plants is running at http://localhost:${port}`);
});
