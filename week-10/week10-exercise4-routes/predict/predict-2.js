// Student name: write your name here
// Puzzle 2: which requests are written in the terminal? (public holds index.html only.)
import express from 'express';

const app = express();
const port = 3000;

// The plants for sale: one object for each plant, like rows in a table.
const plants = [
  { id: 1, name: 'Fern', price: 6.5, description: 'Soft green fronds for a shady corner.' },
  { id: 2, name: 'Cactus', price: 4, description: 'Needs very little water.' },
  { id: 3, name: 'Basil', price: 3.25, description: 'A herb for the kitchen windowsill.' },
];

// Wrap some content in a complete HTML page.
function page(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>${title} | Seaview Plants</title>
  </head>
  <body>
    <main>
      ${content}
    </main>
  </body>
</html>`;
}

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// Write a line in the terminal for every request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// The list of plants.
app.get('/plants', (req, res) => {
  let list = '';
  for (const plant of plants) {
    list += `
        <li><a href="/plant?id=${plant.id}">${plant.name}</a></li>`;
  }
  res.send(page('Our plants', `
      <h1>Our plants</h1>
      <ul>${list}
      </ul>`));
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
