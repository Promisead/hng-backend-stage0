import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 8080;

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "✅ Promise Duke's HNG Backend Stage 0 API is running!",
    endpoint: "/me",
  });
});

// /me endpoint - returns dynamic cat fact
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
    // Try first API
    const { data } = await axios.get("https://catfact.ninja/fact", { timeout: 4000 });
    fact = data?.fact;
  } catch (err1) {
    console.warn("Catfact.ninja failed:", err1.message);
    try {
      // Try second API
      const { data } = await axios.get("https://meowfacts.herokuapp.com/", { timeout: 4000 });
      fact = Array.isArray(data.data) ? data.data[0] : data.data;
    } catch (err2) {
      console.warn("Meowfacts failed:", err2.message);
      // Always use local fallback
      fact = fallbackFacts[Math.floor(Math.random() * fallbackFacts.length)];
    }
  }

  // Ensure we always return a valid JSON
  res.json({
    fact,
    length: fact.length,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
