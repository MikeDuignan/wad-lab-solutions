// Student name: write your name here
// The finished server for exercise 4.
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

// Write a line in the terminal for every request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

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

// One plant, chosen by the id in the query string, as in /plant?id=2.
app.get('/plant', (req, res) => {
  const id = Number(req.query.id);
  const plant = plants.find((item) => item.id === id);
  if (plant === undefined) {
    res.status(404).send(page('Plant not found', `
      <h1>Plant not found</h1>
      <p>Sorry, there is no plant with that number.</p>
      <p><a href="/plants">See all our plants</a></p>`));
    return;
  }
  res.send(page(plant.name, `
      <h1>${plant.name}</h1>
      <p>${plant.description}</p>
      <p>Price: ${plant.price.toFixed(2)} euro</p>
      <p><a href="/plants">See all our plants</a></p>`));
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
