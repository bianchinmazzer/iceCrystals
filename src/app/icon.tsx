import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Loads a Google Font as TTF so satori (ImageResponse) can use it.
async function loadGoogleFont(font: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const resource = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (resource) {
    const res = await fetch(resource[1]);
    if (res.status === 200) return await res.arrayBuffer();
  }
  throw new Error("failed to load font data");
}

export default async function Icon() {
  const fontData = await loadGoogleFont("UnifrakturMaguntia", "IC");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050709",
        }}
      >
        <div
          style={{
            fontSize: 46,
            fontFamily: "UnifrakturMaguntia",
            backgroundImage: "linear-gradient(135deg, #e0f2fe 0%, #7dd3fc 100%)",
            backgroundClip: "text",
            color: "transparent",
            lineHeight: 1,
          }}
        >
          IC
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "UnifrakturMaguntia", data: fontData, style: "normal" }],
    }
  );
}
