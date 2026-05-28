const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

const PORT = 3000;

const API_KEY = "DEMO_KEY";

// Página inicial
app.get("/", (req, res) => {
  res.render("index");
});

// Buscar imagens
app.post("/search", async (req, res) => {
  const termo = req.body.termo;

  try {
    const response = await axios.get(
      `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=10`
    );

    // filtra imagens sem copyright e com termo
    const imagens = response.data.filter((item) => {
      return (
        item.media_type === "image" &&
        !item.copyright &&
        item.title.toLowerCase().includes(termo.toLowerCase())
      );
    });

    res.render("result", {
      imagens: imagens,
      termo: termo,
    });
  } catch (error) {
    console.log(error);

    res.send("Erro ao acessar API");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
