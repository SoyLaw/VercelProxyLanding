export default async function handler(req, res) {
  // ---------- CORS ----------
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end(); // Preflight OK
  }

  try {
    const googleAppscriptURL =
      "https://script.google.com/macros/s/AKfycbyATEa9zuvSGaWrrapjWfE0Ax__IeI8ujGhlGQOeFtyaaohGvrM6ClYF0bxaYIW9gg_Iw/exec";

    const response = await fetch(googleAppscriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ result: "error", error: error.message });
  }
}

