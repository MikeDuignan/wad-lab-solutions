// Student name: write your name here
// Puzzle 6: what status does each of these requests get?
//   A  POST /enquiry with a body that passes every check
//   B  GET /enquiry
//   C  POST /plants
//   D  GET /plant?id=2
//   E  POST /nothing
//   F  GET /enquiry.html   (public holds enquiry.html)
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

// Read form fields sent with POST into req.body.
app.use(express.urlencoded({ extended: false }));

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

// The enquiry form, sent with POST to /enquiry.
app.post('/enquiry', (req, res) => {
  console.log(req.body);

  // Read each field as text, without spaces at either end.
  const fullName = (req.body.fullName || '').trim();
  const email = (req.body.email || '').trim();
  const topic = req.body.topic;
  const message = (req.body.message || '').trim();

  // Check every field again: browser checks can be switched off.
  const problems = [];
  if (fullName === '') {
    problems.push('Enter your name.');
  }
  // A simple check: an @ and a dot somewhere in the address.
  if (!email.includes('@') || !email.includes('.')) {
    problems.push('Enter an email address, such as ann@example.com.');
  }
  // Only the two topics that the form offers.
  if (!['order', 'care'].includes(topic)) {
    problems.push('Choose a topic.');
  }
  if (message.length < 10) {
    problems.push('Write a message of at least 10 characters.');
  }

  // Any problems: answer 400, Bad Request, and list them.
  if (problems.length > 0) {
    let list = '';
    for (const problem of problems) {
      list += `
        <li>${problem}</li>`;
    }
    res.status(400).send(page('Please check your message', `
      <h1>Please check your message</h1>
      <ul>${list}
      </ul>
      <p><a href="/enquiry.html">Back to the form</a></p>`));
    return;
  }

  // Every check passed. Nothing is stored or emailed yet.
  res.send(page('Thank you', `
      <h1>Thank you</h1>
      <p>Your message reached the shop's server.</p>
      <p><a href="/">Back to the home page</a></p>`));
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
