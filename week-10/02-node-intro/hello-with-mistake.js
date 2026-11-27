// hello-with-mistake.js: hello.js with the browser-only line that Node cannot run
const shopName = 'Corner Bakehouse';
console.log(`Hello from ${shopName}!`);

const bakes = ['Scones', 'Sourdough', 'Brownies'];
for (const bake of bakes) {
  console.log(`Baked today: ${bake}`);
}
document.querySelector('h1').textContent = shopName;
