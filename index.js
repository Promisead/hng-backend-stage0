import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 8080;

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Promise Duke's HNG Backend Stage 0 API is running!",
    endpoint: "/me",
  });
});

app.get("/me", async (req, res) => {
  try {
    let fact;

    try {
      const { data } = await axios.get("https://catfact.ninja/fact", { timeout: 4000 });
      fact = data?.fact;
    } catch {
      // Try second API
      try {
        const { data } = await axios.get("https://meowfacts.herokuapp.com/", { timeout: 4000 });
        fact = Array.isArray(data.data) ? data.data[0] : data.data;
      } catch {
        const fallbackFacts = [
          "Cats sleep 16 hours a day.",
          "A group of cats is called a clowder.",
          "Cats have five toes on their front paws.",
          "Cats can rotate their ears 180 degrees.",
          "A cat’s whiskers are generally about the same width as its body."
        ];
        fact = fallbackFacts[Math.floor(Math.random() * fallbackFacts.length)];
      }
    }

    res.status(200).json({
      fact,
      length: fact.length,
      timestamp: new Date().toISOString(),
    });

  } catch (err) {
    console.error("❌ Server error:", err.message);
    res.status(500).json({
      fact: "Could not retrieve a cat fact.",
      length: 0,
      timestamp: new Date().toISOString(),
    });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
