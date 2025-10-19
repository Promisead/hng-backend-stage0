import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.json({
    message: "✅ Promise Duke's HNG Backend Stage 0 API is running!",
    endpoint: "/me",
  });
});

app.get("/me", async (req, res) => {
  let fact;
  const fallbackFacts = [
    "Cats sleep 16 hours a day.",
    "A group of cats is called a clowder.",
    "Cats have five toes on their front paws.",
    "Cats can rotate their ears 180 degrees.",
    "A cat’s whiskers are generally about the same width as its body."
  ];

  try {
    const { data } = await axios.get("https://catfact.ninja/fact", { timeout: 4000 });
    fact = data?.fact;
  } catch {
    fact = fallbackFacts[Math.floor(Math.random() * fallbackFacts.length)];
  }

  res.setHeader("Content-Type", "application/json");

  res.json({
    email: "promiseduke@gmail.com", 
    current_datetime: new Date().toISOString(),
    fact
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
