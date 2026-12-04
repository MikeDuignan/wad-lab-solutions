// Student name: write your name here
// Puzzle 4: what does each of these six bodies get, a 200 or a 400, and which messages?
//
// A  fullName=Ann+Murphy&email=ann%40example.com&topic=care&message=Is+it+safe+for+cats%3F&sendCopy=yes
// B  fullName=+++&email=ann%40example.com&topic=order&message=Please+send+a+catalogue
// C  fullName=Ann+Murphy&email=ann.example.com&topic=care&message=Is+it+safe+for+cats%3F
// D  fullName=Ann+Murphy&email=ann%40example.com&topic=delivery&message=Is+it+safe+for+cats%3F
// E  fullName=Ann+Murphy&email=ann%40example.com&topic=care&message=Hello
// F  sendCopy=yes
import express from 'express';

const app = express();
const port = 3000;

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

// Read form fields sent with POST into req.body.
app.use(express.urlencoded({ extended: false }));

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
