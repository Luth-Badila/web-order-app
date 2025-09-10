const http = require("http");
const fs = require("fs");
const path = require("path");

const dataFile = "./data.json";

const sendFile = (res, filePath, type) => {
  fs.readFile(filePath, (err, content) => {
    if (err) return res.end("file not found");
    res.writeHead(200, { "Content-Type": type });
    res.end(content);
  });
};

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    if (req.url === "/") return sendFile(res, "./public/index.html", "text/html");
    if (req.url === "/dashboard") return sendFile(res, "./public/dashboard.html", "text/html");
    if (req.url.endsWith(".png") || req.url.startsWith("./assets/")) return sendFile(res, "./public" + req.url, "image/png");
    if (req.url.endsWith(".css")) return sendFile(res, "./public" + req.url, "text/css");
    if (req.url.endsWith(".js")) return sendFile(res, "./public" + req.url, "text/javascript");
    if (req.url === "/data") {
      fs.readFile(dataFile, (err, data) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(data || "[]");
      });
    }
  }

  if (req.method === "POST" && req.url === "/submit") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const newItem = JSON.parse(body);
      fs.readFile(dataFile, (err, data) => {
        let items = [];

        if (!err && data.length) {
          items = JSON.parse(data);
        }

        //cek id terakhir, jika kosong mulai dri satu
        const lastId = items.length > 0 ? items[items.length - 1].id || 0 : 0;
        const newId = lastId + 1;

        items.push({ id: newId, ...newItem, editing: false });

        fs.writeFile(dataFile, JSON.stringify(items), () => {
          res.end("Pesanan berhasil dikirim");
        });
      });
    });
  }

  if (req.method === "PUT" && req.url.startsWith("/edit/")) {
    const index = parseInt(req.url.split("/")[2]);
    fs.readFile(dataFile, (err, data) => {
      const items = JSON.parse(data);
      items[index].editing = true;
      fs.writeFile(dataFile, JSON.stringify(items), () => res.end("OK"));
    });
  }

  if (req.method === "PUT" && req.url.startsWith("/update/")) {
    const index = parseInt(req.url.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const updated = JSON.parse(body);
      fs.readFile(dataFile, (err, data) => {
        const items = JSON.parse(data);
        items[index] = { ...updated, editing: false };
        fs.writeFile(dataFile, JSON.stringify(items), () => res.end("OK"));
      });
    });
  }

  if (req.method === "PUT" && req.url.startsWith("/cancel/")) {
    const index = parseInt(req.url.split("/")[2]);
    fs.readFile(dataFile, (err, data) => {
      const items = JSON.parse(data);
      items[index].editing = false;
      fs.writeFile(dataFile, JSON.stringify(items), () => res.end("OK"));
    });
  }

  if (req.method === "DELETE" && req.url.startsWith("/delete/")) {
    const index = parseInt(req.url.split("/")[2]);
    fs.readFile(dataFile, (err, data) => {
      const items = JSON.parse(data);
      items.splice(index, 1);
      fs.writeFile(dataFile, JSON.stringify(items), () => res.end("OK"));
    });
  }
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
