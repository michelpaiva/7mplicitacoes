const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).json({ error: "Faltou o parâmetro url" });
  }
  try {
    const response = await fetch(url);
    const contentType = response.headers.get("content-type");

    res.setHeader("content-type", contentType);
    const data = await response.text();
    res.send(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Proxy rodando na porta " + port);
});
