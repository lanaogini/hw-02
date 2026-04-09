import express from "express";

const app = express();
const PORT = 3000;

const answersV1 = ["Yes", "No", "Maybe", "Ask again later"];

const answersV2 = [
  { text: "Yes", confidence: "high" },
  { text: "No", confidence: "high" },
  { text: "Maybe", confidence: "medium" },
  { text: "Ask again later", confidence: "low" },
];

function getRandom<T>(arr: T[]): T {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index] as T;
}

app.get("/api/v1/8ball", (req, res) => {
  const answer = getRandom(answersV1);
  res.json({ answer });
});

app.get("/api/v2/8ball", (req, res) => {
  const random = getRandom(answersV2);
  res.json({
    answer: random.text,
    confidence: random.confidence,
    timestamp: new Date().toISOString(),
  });
});

app.get("/8ball", (req, res) => {
  res.redirect(302, "/api/v2/8ball");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
