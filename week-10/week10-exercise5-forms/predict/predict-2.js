// Student name: write your name here
// Puzzle 2: what does the terminal show when each of these two forms arrives?
//
// Body A, as it travels:
//   fullName=Ann+Murphy&email=ann%40example.com&topic=care&message=Is+it+safe%3F&sendCopy=yes
// Body B (the same form with the box not ticked, and no message):
//   fullName=Ann+Murphy&email=ann%40example.com&topic=care&message=
import express from 'express';

const app = express();
const port = 3000;

// Read form fields sent with POST into req.body.
app.use(express.urlencoded({ extended: false }));

// The enquiry form, sent with POST to /enquiry.
app.post('/enquiry', (req, res) => {
  console.log(req.body);
  res.send('Message received.');
});

// Start listening for requests on the port.
app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Seaview Plants is running at http://localhost:${port}`);
});
