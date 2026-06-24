import OpenAI from "openai";
import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: "./.env" });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

console.log("KEY:", process.env.SERP_API_KEY);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

function localAIQuery(userQuery) {
  const query = userQuery.toLowerCase();

  /* GAMING */
  if (
    query.includes("fps") ||
    query.includes("oyun") ||
    query.includes("gaming")
  ) {
    return "gaming mouse rgb";
  }

  /* LAPTOP */
  if (
    query.includes("üniversite") ||
    query.includes("ders") ||
    query.includes("laptop")
  ) {
    return "hafif laptop";
  }

  /* SPOR */
  if (
    query.includes("spor") ||
    query.includes("koşu") ||
    query.includes("fitness")
  ) {
    return "spor kulaklık";
  }

  /* HEDİYE */
  if (query.includes("hediye") || query.includes("sevgili")) {
    return "hediye seti";
  }

  /* KIYAFET */
  if (
    query.includes("hoodie") ||
    query.includes("sweat") ||
    query.includes("tişört")
  ) {
    return "oversize hoodie";
  }

  /* AKILLI SAAT */
  if (query.includes("şarj") || query.includes("akıllı saat")) {
    return "uzun pil ömrü smartwatch";
  }

  return userQuery;
}

async function generateSearchQuery(userQuery) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: `
Kullanıcının ihtiyacını analiz et.
Sadece ürün araması için kısa bir shopping query üret.
Sadece query döndür.
Açıklama yazma.
`,
        },
        {
          role: "user",
          content: userQuery,
        },
      ],
      temperature: 0.7,
    });

    return completion.choices[0].message.content.trim();
  } catch (err) {
    console.log("AI QUERY ERROR:", err.message);

    return localAIQuery(userQuery);
  }
}

app.get("/api/products", async (req, res) => {
  const rawQuery = req.query.q || "ürün";

  const aiQuery = await generateSearchQuery(rawQuery);

  const query = aiQuery;

  console.log("Kullanıcı Araması:", rawQuery);
  console.log("AI Query:", query);

  try {
    const response = await axios.get("https://serpapi.com/search", {
      params: {
        engine: "google_shopping",
        q: query,
        api_key: process.env.SERP_API_KEY,
      },
    });

    const results = response.data.shopping_results || [];

    const products = results.map((item, index) => ({
      id: index + 1,
      name: item.title || "Ürün",
      price: parseFloat(item.price?.replace(/[^\d]/g, "")) || 1000,
      image: item.thumbnail || "https://via.placeholder.com/300",
      link: item.product_link || item.link || item.serpapi_link || "#",
    }));

    res.json(products);
  } catch (err) {
    console.log("HATA:", err.message);
    res.status(500).json({ error: "Ürün çekilemedi" });
  }
});

/* 🔥 BURASI DIŞARIDA */
app.listen(PORT, () => {
  console.log("Server çalışıyor: http://localhost:3000");
});
