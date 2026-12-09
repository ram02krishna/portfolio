import { ImageResponse } from "next/og";

export const alt = "Ram Krishna — Backend · DevOps · Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121214",
          padding: "48px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: "18px",
            border: "1px solid #38383a",
            background: "#1e1e1e",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              background: "#28282c",
              borderBottom: "1px solid #38383a",
            }}
          >
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ width: "14px", height: "14px", borderRadius: "999px", background: "#ff5f56" }} />
              <div style={{ width: "14px", height: "14px", borderRadius: "999px", background: "#ffbd2e" }} />
              <div style={{ width: "14px", height: "14px", borderRadius: "999px", background: "#27c93f" }} />
            </div>
            <div style={{ color: "#98989d", fontSize: "18px" }}>ramkrishna — ~/portfolio — zsh</div>
            <div style={{ width: "62px" }} />
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "44px 48px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", fontSize: "22px", color: "#98989d" }}>
                <span style={{ color: "#10b981" }}>ramkrishna@portfolio</span>
                <span>:</span>
                <span style={{ color: "#06b6d4" }}>~</span>
                <span>$ whoami</span>
              </div>
              <div
                style={{
                  fontSize: "64px",
                  fontWeight: 800,
                  color: "#f5f5f7",
                  lineHeight: 1.1,
                }}
              >
                Ram Krishna
              </div>
              <div style={{ fontSize: "28px", color: "#10b981", fontWeight: 600 }}>
                Backend · DevOps · Full-Stack Engineer | CSE @ IIIT Nagpur
              </div>
              <div style={{ fontSize: "22px", color: "#98989d", marginTop: "6px" }}>
                {"// Building concurrency-safe APIs, real-time WebRTC apps, and AWS infrastructure."}
              </div>
            </div>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {[
                "20% faster APIs",
                "0 double-bookings @ 1k req",
                "66ms p95 latency",
                "Node.js · PostgreSQL · Redis · AWS",
              ].map((pill) => (
                <div
                  key={pill}
                  style={{
                    borderRadius: "8px",
                    border: "1px solid #38383a",
                    background: "#121214",
                    color: "#06b6d4",
                    padding: "10px 18px",
                    fontSize: "19px",
                  }}
                >
                  {pill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
