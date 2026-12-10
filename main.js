const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("http");
const deviceDetedtor = require("node-device-detector");

const app = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/user_info") {
    const userData = req.headers["user-agent"];

    const detector = new deviceDetedtor();
    const result = detector.detect(userData);
    console.log(result);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
    <h1>Browser-type: ${result.client.type}</h1>
    <h1>Browser-name: ${result.client.name}</h1>
    <h1>Device-brand: ${result.device.brand}</h1>
    `);
  }

  // POST
  if (req.method === "POST" && req.url === "/create") {
    console.log("Post ishladi");
  }
});

const files = [
  "src/components/nav/NavBar/index.js",
  "src/components/nav/NavBarMenu/index.js",
  "src/components/nav/NavBarSearch/index.js",
  "int_tests/.gitkeep",
  "mocks/.gitkeep",
  "__tests__/.gitkeep",
  "coverage/.gitkeep",
  "dist/.gitkeep",
  "docs/.gitkeep",
  "api/.gitkeep",
  "public/.gitkeep",
  "scripts/.gitkeep",
  "scripts/deployment/.gitkeep",
  ".gitignore",
  "index.js",
];

async function createProjectStructure() {
  await fs.mkdir(path.join(__dirname, "src", "components", "nav"), {
    recursive: true,
  });

  for (const file of files) {
    const filePath = path.join(__dirname, file);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, "", "utf8");
    console.log("Fayl yaratildi:", filePath);
  }
}

createProjectStructure().catch((error) => {
  console.error("Loyiha tuzilmasini yaratishda xatolik:", error);
  process.exitCode = 1;
});
