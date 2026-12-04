// Student name: write your name here
// List the stock of Seaview Plants in the terminal.
import { plants } from './plants.js';

const shopName = 'Seaview Plants';
console.log(`Welcome to ${shopName}`);

for (const plant of plants) {
  console.log(`${plant.id}: ${plant.name} costs ${plant.price.toFixed(2)} euro`);
}
console.log(`${plants.length} plants in stock`);
