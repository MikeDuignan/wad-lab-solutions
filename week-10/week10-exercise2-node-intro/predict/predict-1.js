// Student name: write your name here
// Puzzle 1: what does the terminal show, and in what order?
const shopName = 'Seaview Plants';
const plants = ['Fern', 'Cactus', 'Basil'];

console.log(`Welcome to ${shopName}`);
for (const plant of plants) {
  console.log(`In stock: ${plant}`);
}
console.log(plants.length);
console.log(plants);
