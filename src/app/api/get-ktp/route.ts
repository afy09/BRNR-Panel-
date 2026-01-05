export async function GET(req: any) {
  const { searchParams } = new URL(req.url);
  const image = searchParams.get("image");
  const KTP_KEY = process.env.NEXT_PUBLIC_KTP_KEY;

  if (!image) {
    return new Response(JSON.stringify({ error: "Image URL is required" }), { status: 400 });
  }

  // Cek apakah request berasal dari domain kita (contoh: mywebsite.com)
  //   const referer = req.headers.get("referer");
  //   if (!referer || !referer.includes("http://localhost:40000")) {
  //     return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 });
  //   }

  try {
    const response = await fetch(`${image}&key=${KTP_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch image");

    const buffer = await response.arrayBuffer();
    const contentType = response.headers.get("content-type") || "application/octet-stream";

    return new Response(Buffer.from(buffer), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer", // Cegah URL ini dibuka di luar aplikasi
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to load image" }), { status: 500 });
  }
}
