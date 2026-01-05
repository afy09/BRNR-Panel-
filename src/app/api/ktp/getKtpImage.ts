import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { imageUrl } = req.query; // Ambil URL dari query

  if (!imageUrl || typeof imageUrl !== "string") {
    return res.status(400).json({ error: "URL gambar tidak valid" });
  }

  try {
    // Tambahkan API key di query params
    const apiKey = process.env.NEXT_PUBLIC_KTP_KEY;
    const imageUrlWithKey = `${imageUrl}?key=${apiKey}`;

    const response = await fetch(imageUrlWithKey);

    if (!response.ok) {
      throw new Error("Gagal mengambil gambar");
    }

    const imageBuffer = await response.arrayBuffer();
    res.setHeader("Content-Type", response.headers.get("Content-Type") || "image/jpeg");
    res.send(Buffer.from(imageBuffer));
  } catch (error) {
    console.error("Error fetching KTP image:", error);
    res.status(500).json({ error: "Gagal mengambil gambar" });
  }
}
