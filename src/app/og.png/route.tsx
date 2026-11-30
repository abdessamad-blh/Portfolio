import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";

// Open Graph image (link previews on LinkedIn, WhatsApp, Slack…), generated once at
// build time into out/og.png. A route (not opengraph-image.tsx) so the exported file
// keeps its .png extension: static hosts like GitHub Pages pick the content type from it.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };
const NAVY = "#0f172a";
const BLUE = "#2563eb";

export async function GET() {
  const root = process.cwd();
  const [bold, medium, photo] = await Promise.all([
    readFile(path.join(root, "src/assets/fonts/Inter-Bold.otf")),
    readFile(path.join(root, "src/assets/fonts/Inter-Medium.otf")),
    readFile(path.join(root, "public", profile.photo.replace(/^\//, ""))),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const [titleLead, ...rest] = profile.title.split(" — ");
  const current = experience.find((item) => /present/i.test(item.period));
  const host = getSiteUrl().replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          backgroundImage: "radial-gradient(circle at 1px 1px, #dbeafe 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
          fontFamily: "Inter",
          color: NAVY,
        }}
      >
        {/* Left: text */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 500, color: "#475569" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 12,
                background: NAVY,
                color: "#fff",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              A
              <div style={{ width: 9, height: 4, background: "#60a5fa", borderRadius: 2, marginLeft: 2, marginTop: 14 }} />
            </div>
            {host}
          </div>
          <div style={{ marginTop: 36, fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 26, fontSize: 36, fontWeight: 700 }}>{titleLead}</div>
          {rest.length ? (
            <div style={{ marginTop: 6, fontSize: 34, fontWeight: 500, color: BLUE }}>{rest.join(" — ")}</div>
          ) : null}
          <div style={{ marginTop: 36, display: "flex", gap: 14, fontSize: 24, fontWeight: 500, color: "#334155" }}>
            {current ? (
              <div style={{ display: "flex", padding: "10px 18px", borderRadius: 999, background: "#eff6ff", border: "1px solid #bfdbfe" }}>
                {`${current.role} @ ${current.organization}`}
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: photo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 56 }}>
          <div style={{ display: "flex", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 18,
                width: 340,
                height: 340,
                borderRadius: 40,
                border: `3px solid #bfdbfe`,
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              alt=""
              width={340}
              height={340}
              style={{ borderRadius: 40, objectFit: "cover", boxShadow: "0 20px 50px rgba(15,23,42,0.25)" }}
            />
          </div>
        </div>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 12, background: BLUE, display: "flex" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "Inter", data: medium, weight: 500, style: "normal" },
      ],
    }
  );
}
