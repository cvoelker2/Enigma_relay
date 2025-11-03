export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const target =
    "https://script.google.com/macros/s/AKfycbyuECLiA4P03RbRvXw8g3myjzUu9b4ejmK_2yQ3nFIOZMcnb8LajSCXFqOgmI34T0Yj/exec";

  try {
    const response = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const text = await response.text();
    return res.status(200).json({ status: response.status, message: text });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
