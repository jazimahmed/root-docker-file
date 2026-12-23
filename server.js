const http = require("http");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Task 406 Root Dockerfile Test</title>
</head>
<body>
  <main>
    <p>Application is running</p>
    <h1>Task 406 – Root Dockerfile</h1>
    <p>This app is intended to be built using the repository-root <code>Dockerfile</code>.</p>
    <p>Runtime port: <code>${port}</code></p>
    <p>Build verification marker: <code>TASK406_ROOT_DOCKERFILE</code></p>
  </main>
</body>
</html>`);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`TASK406_ROOT_DOCKERFILE: listening on 0.0.0.0:${port}`);
});
