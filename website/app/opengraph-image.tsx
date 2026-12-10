import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const iconData = readFileSync(
  join(process.cwd(), "public", "loomless-icon.png"),
).toString("base64");

/** Concentric rings, drawn as squares so Satori renders them without a canvas. */
function rings() {
  const radii = [520, 430, 350, 278, 214, 158, 110];
  return radii.map((radius, index) => (
    <div
      key={radius}
      style={{
        position: "absolute",
        right: -radius * 0.62,
        top: 315 - radius,
        width: radius * 2,
        height: radius * 2,
        borderRadius: "50%",
        border: `${index === 0 ? 2 : 1}px solid rgba(139,134,255,${
          index === 0 ? 0.4 : 0.22 - index * 0.02
        })`,
        display: "flex",
      }}
    />
  ));
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#05060f",
          backgroundImage:
            "radial-gradient(70% 60% at 8% 6%, rgba(75,69,232,0.42), rgba(5,6,15,0) 62%), radial-gradient(50% 50% at 96% 96%, rgba(181,124,255,0.26), rgba(5,6,15,0) 60%)",
          color: "#eceeff",
          padding: "64px 72px",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        {rings()}

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <img
            src={`data:image/png;base64,${iconData}`}
            width="76"
            height="76"
            alt=""
            style={{ borderRadius: "20px" }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "36px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#eceeff",
            }}
          >
            LoomLess
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              fontSize: "20px",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(206,211,255,0.55)",
            }}
          >
            Chrome extension
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", position: "relative" }}>
          <div
            style={{
              display: "flex",
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: "#ffffff",
            }}
          >
            Record anything.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              color: "#8b86ff",
            }}
          >
            Keep everything.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              marginTop: "10px",
              color: "rgba(236,238,255,0.78)",
            }}
          >
            Screen, window or tab, with camera and mic. Edited and saved on your machine.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "24px",
            fontWeight: 600,
            color: "rgba(206,211,255,0.6)",
          }}
        >
          <div style={{ display: "flex", letterSpacing: "0.04em" }}>loomless.fun</div>
          <div style={{ display: "flex", letterSpacing: "0.04em" }}>
            Free · Open source · Nothing uploads
          </div>
        </div>
      </div>
    ),
    size,
  );
}
