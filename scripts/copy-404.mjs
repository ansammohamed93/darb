import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["trips", "about", "reviews", "contact"];
const trips = ["luxor", "redsea", "siwa", "istanbul", "georgia", "malaysia"];

for (const route of [...routes, ...trips.map((id) => `trips/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + trips.length} route entries written`);
