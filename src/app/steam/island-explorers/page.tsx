/* eslint-disable @next/next/no-img-element */
// Island Explorers – STEAM Holiday Camp (December).
// Generated from the design in public/island-explorers-landing (1).html.
import type { Metadata } from "next";
import { Nunito_Sans, Poppins } from "next/font/google";
import "./island-explorers.css";

// The design uses heavier weights (800/900) than the site-wide fonts load,
// so this page loads its own copies and overrides the font variables locally.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-primary",
});
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-secondary",
});

export const metadata: Metadata = {
  title: "Island Explorers – STEAM Holiday Camp | Yuvabe Education",
  description:
    "Island Explorers: a STEAM holiday camp for ages 8–12 at Deepanam School, 21–24 & 28–31 December, 10:00 AM–12:30 PM. Hands-on science, technology, engineering, arts and math explorations.",
};

export default function IslandExplorersPage() {
  return (
    <div
      className={`ie ${poppins.variable} ${nunitoSans.variable}`}
      style={{
        fontFamily:
          "var(--font-secondary), var(--font-primary), system-ui, sans-serif",
        color: "#121212",
        background: "#FBF6EC",
        overflow: "hidden",
      }}
    >
      <section style={{ position: "relative", padding: "24px 24px 0" }}>
        <div
          aria-hidden="true"
          className="a-pulse"
          style={{
            position: "absolute",
            top: "-220px",
            right: "-180px",
            width: "620px",
            height: "620px",
            borderRadius: "50%",
            background: "#F7C028",
          }}
        />
        <div
          aria-hidden="true"
          className="a-float2"
          style={{
            position: "absolute",
            top: "380px",
            right: "9%",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            background: "#8BC34A",
          }}
        />
        <div
          aria-hidden="true"
          className="a-float"
          style={{
            position: "absolute",
            top: "140px",
            left: "46%",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "#F15A29",
          }}
        />
        <div
          aria-hidden="true"
          className="a-float2"
          style={{
            position: "absolute",
            top: "520px",
            left: "3%",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "#25B6B0",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: "2",
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "40px",
          }}
        >
          <div
            style={{ flex: "1 1 480px", minWidth: "0", padding: "32px 0 48px" }}
          >
            <div
              className="a-rise d1"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "800",
                fontSize: "clamp(16px, 2vw, 22px)",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                background: "#6B2CE0",
                padding: "8px 16px",
                borderRadius: "12px",
              }}
            >
              {"STEAM Holiday Camp · December"}
            </div>
            <h1
              className="a-rise d2"
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "900",
                fontSize: "clamp(52px, 6.4vw, 92px)",
                lineHeight: "0.92",
                letterSpacing: "-0.03em",
                color: "#121212",
              }}
            >
              {"Island"}
              <br />
              <span style={{ color: "#6B2CE0" }}>{"Explorers"}</span>
            </h1>
            <p
              className="a-rise d3"
              style={{
                margin: "22px 0 0",
                maxWidth: "560px",
                fontSize: "20px",
                lineHeight: "1.55",
                color: "#2A2A2A",
              }}
            >
              {
                "This vacation, join us on an exciting journey to discover fascinating island landscapes and their hidden mysteries! Dive into hands-on STEAM explorations, creative challenges and thrilling discoveries as you unleash your inner explorer."
              }
            </p>
            <div
              className="a-rise d4"
              style={{
                marginTop: "30px",
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
              }}
            >
              <a
                className="btn btn-primary"
                href="https://docs.google.com/forms/d/1r9dBU4jPzMOKgJFM6ZSP83V0QLBtEwtcIhz1CvUsDmY/viewform"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "56px",
                  padding: "0 30px",
                  borderRadius: "999px",
                  background: "#6B2CE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontFamily: "var(--font-primary), sans-serif",
                  fontWeight: "700",
                  fontSize: "18px",
                }}
              >
                {"Register now "}
                <span aria-hidden="true">{"→"}</span>
              </a>
              <a
                className="btn btn-yellow"
                href="https://wa.me/919360698893"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "56px",
                  padding: "0 26px",
                  borderRadius: "999px",
                  background: "#F7C028",
                  color: "#121212",
                  textDecoration: "none",
                  fontFamily: "var(--font-primary), sans-serif",
                  fontWeight: "700",
                  fontSize: "18px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#121212"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                {"WhatsApp 93606 98893"}
              </a>
            </div>
            <div
              className="a-rise d5"
              style={{
                marginTop: "28px",
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "15px",
              }}
            >
              <span
                style={{
                  background: "#121212",
                  color: "#F7C028",
                  padding: "8px 16px",
                  borderRadius: "999px",
                }}
              >
                {"Ages 8–12"}
              </span>
              <span
                style={{
                  background: "#FFFFFF",
                  color: "#121212",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  boxShadow: "0 2px 6px rgba(18,18,18,0.08)",
                }}
              >
                {"10:00 AM – 12:30 PM"}
              </span>
              <span
                style={{
                  background: "#FFFFFF",
                  color: "#121212",
                  padding: "8px 16px",
                  borderRadius: "999px",
                  boxShadow: "0 2px 6px rgba(18,18,18,0.08)",
                }}
              >
                {"Deepanam School"}
              </span>
            </div>
          </div>
          <div
            className="a-rise d3"
            style={{ flex: "1 1 520px", minWidth: "0" }}
          >
            <svg
              role="img"
              aria-label="Animated island with a palm tree, a treasure trail, a compass, a magnifying glass and spinning gears"
              viewBox="0 0 698 300"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                overflow: "hidden",
              }}
            >
              <g className="svg-waves">
                <path
                  d="M-80 262 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 L800 300 L-80 300 Z"
                  fill="#46D7D1"
                />
              </g>
              <rect x="0" y="272" width="698" height="40" fill="#25B6B0" />
              <path d="M330 242 L402 110 L474 242 Z" fill="#6B2CE0" />
              <path
                d="M386 139 L402 110 L418 139 L409 133 L402 144 L395 133 Z"
                fill="#FFFFFF"
              />
              <ellipse cx="432" cy="246" rx="200" ry="32" fill="#F7C028" />
              <path
                d="M258 244 Q330 176 412 200 Q500 160 608 244 Z"
                fill="#8BC34A"
              />
              <g className="svg-sway">
                <path
                  d="M548 244 Q534 190 556 140"
                  stroke="#8A5A2B"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                />
                <g fill="#2E9E6B">
                  <ellipse
                    cx="528"
                    cy="136"
                    rx="32"
                    ry="10"
                    transform="rotate(20 556 140)"
                  />
                  <ellipse
                    cx="584"
                    cy="136"
                    rx="32"
                    ry="10"
                    transform="rotate(-20 556 140)"
                  />
                  <ellipse
                    cx="538"
                    cy="124"
                    rx="28"
                    ry="9"
                    transform="rotate(-35 556 140)"
                  />
                  <ellipse
                    cx="574"
                    cy="124"
                    rx="28"
                    ry="9"
                    transform="rotate(35 556 140)"
                  />
                </g>
                <circle cx="560" cy="146" r="6" fill="#8A5A2B" />
              </g>
              <path
                className="svg-trail"
                d="M40 262 C110 182 170 290 250 226 S380 180 446 206"
                stroke="#121212"
                strokeWidth="4"
                strokeDasharray="2 11"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M444 194 L468 218 M468 194 L444 218"
                stroke="#E63946"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <g className="svg-boat">
                <path d="M80 262 L150 262 L138 278 L92 278 Z" fill="#F15A29" />
                <path
                  d="M114 262 L114 222 L140 256 Z"
                  fill="#FFFFFF"
                  stroke="#121212"
                  strokeWidth="2"
                />
              </g>
              <g className="a-float" style={{ transformBox: "fill-box" }}>
                <circle
                  cx="72"
                  cy="72"
                  r="44"
                  fill="#FFFFFF"
                  stroke="#121212"
                  strokeWidth="3"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="34"
                  fill="none"
                  stroke="#D4D4DB"
                  strokeWidth="2"
                />
                <g className="svg-needle">
                  <path d="M72 40 L80 72 L72 72 Z" fill="#6B2CE0" />
                  <path d="M72 40 L64 72 L72 72 Z" fill="#4714A8" />
                  <path d="M72 104 L80 72 L64 72 Z" fill="#F15A29" />
                </g>
                <circle cx="72" cy="72" r="4" fill="#121212" />
              </g>
              <g className="a-float2" style={{ transformBox: "fill-box" }}>
                <circle
                  cx="196"
                  cy="66"
                  r="26"
                  fill="#FFF8DA"
                  stroke="#121212"
                  strokeWidth="5"
                />
                <path
                  d="M214 86 L236 108"
                  stroke="#121212"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M184 58 q8 -8 18 -6"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <g className="svg-spin">
                <circle
                  cx="300"
                  cy="60"
                  r="17"
                  fill="none"
                  stroke="#6B2CE0"
                  strokeWidth="10"
                  strokeDasharray="6 5"
                />
                <circle cx="300" cy="60" r="11" fill="#6B2CE0" />
                <circle cx="300" cy="60" r="4" fill="#FBF6EC" />
              </g>
              <g
                className="svg-spin-fast"
                style={{ animationDirection: "reverse" }}
              >
                <circle
                  cx="336"
                  cy="34"
                  r="11"
                  fill="none"
                  stroke="#25B6B0"
                  strokeWidth="7"
                  strokeDasharray="4 4"
                />
                <circle cx="336" cy="34" r="6" fill="#25B6B0" />
              </g>
              <g className="svg-spin">
                <g fill="none" stroke="#F15A29" strokeWidth="3">
                  <ellipse cx="640" cy="40" rx="28" ry="10" />
                  <ellipse
                    cx="640"
                    cy="40"
                    rx="28"
                    ry="10"
                    transform="rotate(60 640 40)"
                  />
                  <ellipse
                    cx="640"
                    cy="40"
                    rx="28"
                    ry="10"
                    transform="rotate(-60 640 40)"
                  />
                </g>
                <circle cx="640" cy="40" r="5" fill="#F15A29" />
              </g>
            </svg>
          </div>
        </div>
      </section>
      <div
        aria-label="Science, Technology, Engineering, Arts, Math"
        style={{ background: "#122A6B", padding: "18px 0", overflow: "hidden" }}
      >
        <div
          className="marquee"
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-primary), sans-serif",
            fontWeight: "800",
            fontSize: "26px",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ paddingRight: "40px" }}>
            {"Science "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Technology "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Engineering "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Arts "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Math "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Explore "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Create "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Discover "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
          </span>
          <span style={{ paddingRight: "40px" }}>
            {"Science "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Technology "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Engineering "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Arts "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Math "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Explore "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Create "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
            {" Discover "}
            <span style={{ color: "#F7C028" }}>{"✦"}</span>
          </span>
        </div>
      </div>
      <section
        id="steam"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "96px 24px 72px",
        }}
      >
        <div className="reveal" style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-primary), sans-serif",
              fontWeight: "700",
              fontSize: "14px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#6B2CE0",
            }}
          >
            {"Your expedition kit"}
          </div>
          <h2
            style={{
              margin: "10px 0 0",
              fontFamily: "var(--font-primary), sans-serif",
              fontWeight: "800",
              fontSize: "clamp(34px, 4.5vw, 54px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
              color: "#121212",
            }}
          >
            {"Five ways to explore the island"}
          </h2>
          <p
            style={{
              margin: "14px auto 0",
              maxWidth: "620px",
              fontSize: "18px",
              lineHeight: "1.6",
              color: "#2A2A2A",
            }}
          >
            {
              "Every day mixes hands-on explorations, creative challenges and thrilling discoveries across all five STEAM areas."
            }
          </p>
        </div>
        <div
          style={{
            marginTop: "48px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              boxShadow: "0 8px 24px rgba(18,18,18,0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#F7C028",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 3h6" />
                <path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
                <path d="M7 15h10" />
              </svg>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "22px",
                color: "#121212",
              }}
            >
              {"Science"}
            </h3>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: "16px",
                lineHeight: "1.55",
                color: "#3F3F46",
              }}
            >
              {"Observe, ask questions and test ideas like a real explorer."}
            </p>
          </div>
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              boxShadow: "0 8px 24px rgba(18,18,18,0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#25B6B0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M2 20h20" />
                <path d="M9 10l-2 2 2 2" />
                <path d="M15 10l2 2-2 2" />
              </svg>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "22px",
                color: "#121212",
              }}
            >
              {"Technology"}
            </h3>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: "16px",
                lineHeight: "1.55",
                color: "#3F3F46",
              }}
            >
              {"Use smart tools to map, record and share what you find."}
            </p>
          </div>
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              boxShadow: "0 8px 24px rgba(18,18,18,0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#6B2CE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
                <circle cx="12" cy="12" r="7" />
              </svg>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "22px",
                color: "#121212",
              }}
            >
              {"Engineering"}
            </h3>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: "16px",
                lineHeight: "1.55",
                color: "#3F3F46",
              }}
            >
              {"Design, build and test your own creations as a team."}
            </p>
          </div>
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              boxShadow: "0 8px 24px rgba(18,18,18,0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#F15A29",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22Z" />
                <circle cx="7.5" cy="10.5" r="1.2" />
                <circle cx="12" cy="7" r="1.2" />
                <circle cx="16.5" cy="10.5" r="1.2" />
              </svg>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "22px",
                color: "#121212",
              }}
            >
              {"Arts"}
            </h3>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: "16px",
                lineHeight: "1.55",
                color: "#3F3F46",
              }}
            >
              {"Sketch, colour and imagine the island in your own way."}
            </p>
          </div>
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              boxShadow: "0 8px 24px rgba(18,18,18,0.08)",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#8BC34A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 7h8" />
                <path d="M8 12h2M14 12h2M8 16h2M14 16h2" />
              </svg>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "22px",
                color: "#121212",
              }}
            >
              {"Math"}
            </h3>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: "16px",
                lineHeight: "1.55",
                color: "#3F3F46",
              }}
            >
              {"Count, measure and crack number puzzles on the trail."}
            </p>
          </div>
        </div>
      </section>
      <section id="details" style={{ padding: "0 24px 96px" }}>
        <div
          className="reveal"
          style={{
            position: "relative",
            maxWidth: "1200px",
            margin: "0 auto",
            background: "#122A6B",
            borderRadius: "32px",
            padding: "clamp(28px, 5vw, 56px)",
            overflow: "hidden",
            display: "flex",
            flexWrap: "wrap",
            gap: "40px",
            alignItems: "center",
          }}
        >
          <div
            aria-hidden="true"
            className="a-pulse"
            style={{
              position: "absolute",
              bottom: "-120px",
              right: "-80px",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "#6B2CE0",
              opacity: "0.6",
            }}
          />
          <div
            style={{ position: "relative", flex: "999 1 520px", minWidth: "0" }}
          >
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "800",
                fontSize: "clamp(30px, 4vw, 46px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {"Camp details"}
            </h2>
            <div
              style={{
                marginTop: "32px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "28px 32px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#F7C028",
                  }}
                >
                  {"Dates"}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "22px",
                    lineHeight: "1.3",
                    color: "#FFFFFF",
                  }}
                >
                  {"21–24 December"}
                  <br />
                  {"28–31 December"}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#F7C028",
                  }}
                >
                  {"Time"}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "22px",
                    lineHeight: "1.3",
                    color: "#FFFFFF",
                  }}
                >
                  {"10:00 AM – 12:30 PM"}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#F7C028",
                  }}
                >
                  {"Venue"}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "22px",
                    lineHeight: "1.3",
                    color: "#FFFFFF",
                  }}
                >
                  {"Deepanam School"}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#F7C028",
                  }}
                >
                  {"Ages"}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "22px",
                    lineHeight: "1.3",
                    color: "#FFFFFF",
                  }}
                >
                  {"8–12 years"}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#F7C028",
                  }}
                >
                  {"Contribution"}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontFamily: "var(--font-primary), sans-serif",
                    fontWeight: "700",
                    fontSize: "22px",
                    lineHeight: "1.3",
                    color: "#FFFFFF",
                  }}
                >
                  {"AV ₹200 / day"}
                  <br />
                  {"Non-AV ₹300 / day"}
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              flex: "1 1 220px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              className="a-float"
              style={{
                background: "#FFFFFF",
                borderRadius: "24px",
                padding: "14px",
              }}
            >
              <img
                src="/images/steam/island-explorers-qr.png"
                alt="QR code: scan to register for the STEAM Holiday Camp"
                style={{ width: "180px", height: "180px", display: "block" }}
              />
            </div>
            <div
              style={{
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "15px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#F7C028",
              }}
            >
              {"Scan to register"}
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          background: "#6B2CE0",
          padding: "96px 24px",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          className="a-float"
          style={{
            position: "absolute",
            top: "-60px",
            left: "-60px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: "#F7C028",
          }}
        />
        <div
          aria-hidden="true"
          className="a-float2"
          style={{
            position: "absolute",
            bottom: "-80px",
            right: "-40px",
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            background: "#25B6B0",
          }}
        />
        <div
          aria-hidden="true"
          className="a-blink"
          style={{
            position: "absolute",
            top: "60px",
            right: "18%",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#8BC34A",
          }}
        />
        <div
          className="reveal"
          style={{
            position: "relative",
            maxWidth: "820px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontFamily: "var(--font-primary), sans-serif",
              fontWeight: "900",
              fontSize: "clamp(40px, 6vw, 76px)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            {"Ready to explore?"}
          </h2>
          <p
            style={{
              margin: "18px auto 0",
              maxWidth: "560px",
              fontSize: "20px",
              lineHeight: "1.55",
              color: "#FFFFFF",
            }}
          >
            {"Register online or message us on WhatsApp to save your spot."}
          </p>
          <div
            style={{
              marginTop: "34px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            <a
              className="btn btn-yellow"
              href="https://docs.google.com/forms/d/1r9dBU4jPzMOKgJFM6ZSP83V0QLBtEwtcIhz1CvUsDmY/viewform"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "60px",
                padding: "0 34px",
                borderRadius: "999px",
                background: "#F7C028",
                color: "#121212",
                textDecoration: "none",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "800",
                fontSize: "19px",
              }}
            >
              {"Register now "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            <a
              className="btn"
              href="https://wa.me/919360698893"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: "60px",
                padding: "0 30px",
                borderRadius: "999px",
                background: "#FFFFFF",
                color: "#121212",
                textDecoration: "none",
                fontFamily: "var(--font-primary), sans-serif",
                fontWeight: "700",
                fontSize: "19px",
              }}
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#121212"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              {"93606 98893"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
