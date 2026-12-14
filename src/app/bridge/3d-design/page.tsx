/* eslint-disable @next/next/no-img-element */
// 3D Product Design Programme page.
// Generated from the design in public/3d/index.html; images come from public/3d/.
import type { Metadata } from "next";
import { Nunito_Sans, Poppins } from "next/font/google";
import "./3d-design.css";
import Motion3D from "./Motion3D";

// The design uses heavier weights (800/900) than the site-wide fonts load,
// so this page loads its own copies and overrides the font variables locally.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-primary",
});
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-secondary",
});

export const metadata: Metadata = {
  title: "3D Product Design Programme | Yuvabe Education",
  description:
    "Free 2-month 3D Product Design programme by Yuvabe Education × 3DPD. Online + weekend practicals at Saracon Campus, Auroville. Paid internship with 3DPD, Bengaluru, for selected students.",
};

export default function ThreeDDesignPage() {
  return (
    <div
      className={`p3d ${poppins.variable} ${nunitoSans.variable}`}
      style={{
        width: "100%",
        background: "#0A1030",
        color: "#E6EBF4",
        fontFamily: "var(--font-secondary), var(--font-primary), sans-serif",
      }}
    >
      <Motion3D />
      <section data-grid=""
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#0A1030",
          backgroundImage:
            "linear-gradient(rgba(143,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,188,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div data-orb="1"
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-200px",
            top: "-160px",
            width: "760px",
            height: "760px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(107,44,224,0.42) 0%, rgba(107,44,224,0) 65%)",
          }}
        />
        <div data-orb="2"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-260px",
            bottom: "-300px",
            width: "760px",
            height: "760px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(61,139,255,0.22) 0%, rgba(61,139,255,0) 65%)",
          }}
        />
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            position: "relative",
            paddingTop: "20px",
            paddingBottom: "104px",
          }}
        >
          <nav
            aria-label="Breadcrumb"
            style={{
              fontFamily: "var(--font-primary), system-ui, sans-serif",
              fontSize: "13px",
              letterSpacing: "0.08em",
              color: "#C0CCE4",
              padding: "8px 0 44px",
            }}
          >
            <a href="/" style={{ color: "#C0CCE4", textDecoration: "none" }}>
              {"HOME"}
            </a>{" "}
            <span style={{ color: "#8FBCFF" }}>{"/"}</span>{" "}
            <a
              href="/bridge"
              style={{ color: "#C0CCE4", textDecoration: "none" }}
            >
              {"PROGRAMS"}
            </a>{" "}
            <span style={{ color: "#8FBCFF" }}>{"/"}</span>{" "}
            <span style={{ color: "#F7C028", fontWeight: "700" }}>
              {"3D PRODUCT DESIGN"}
            </span>
          </nav>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "56px",
            }}
          >
            <div
              style={{
                flex: "1 1 460px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <div data-hero="1"
                className="tag"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                <span style={{ color: "#F7C028" }}>{"JAN 2027"}</span>
                <span
                  style={{
                    width: "36px",
                    height: "1.5px",
                    background: "#8FBCFF",
                  }}
                />
                {"3D Product Design Programme"}
              </div>
              <h1 data-hero="2"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "900",
                  fontSize: "clamp(42px, 6vw, 76px)",
                  lineHeight: "0.98",
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                }}
              >
                {"YOUR 3D DESIGN "}
                <span style={{ color: "#A785FF" }}>
                  {"CAREER STARTS HERE."}
                </span>
              </h1>
              <p data-hero="3"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "19px",
                  lineHeight: "1.6",
                  color: "#C0CCE4",
                  maxWidth: "540px",
                }}
              >
                {
                  "A free, industry-led 3D Product Design programme with 3DPD — 3D Product Development. Train for two months, then get ready to "
                }
                <strong style={{ color: "#F7C028" }}>
                  {"work in Bengaluru"}
                </strong>
                {" through a paid internship for selected students."}
              </p>
              <div data-hero="4"
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #F7C028",
                    borderLeft: "2px solid #F7C028",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #F7C028",
                    borderRight: "2px solid #F7C028",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #F7C028",
                    borderLeft: "2px solid #F7C028",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #F7C028",
                    borderRight: "2px solid #F7C028",
                  }}
                />
                <div
                  style={{
                    padding: "14px 18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      color: "#8FBCFF",
                    }}
                  >
                    {"FEE"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#F7C028",
                    }}
                  >
                    {"100% Free"}
                  </div>
                </div>
                <div
                  style={{
                    padding: "14px 18px",
                    borderLeft: "1px solid rgba(143,188,255,0.28)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      color: "#8FBCFF",
                    }}
                  >
                    {"DURATION"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#FFFFFF",
                    }}
                  >
                    {"2 Months"}
                  </div>
                </div>
                <div
                  style={{
                    padding: "14px 18px",
                    borderLeft: "1px solid rgba(143,188,255,0.28)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      color: "#8FBCFF",
                    }}
                  >
                    {"FORMAT"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#FFFFFF",
                    }}
                  >
                    {"Online + Weekend"}
                  </div>
                </div>
                <div
                  style={{
                    padding: "14px 18px",
                    borderLeft: "1px solid rgba(143,188,255,0.28)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      color: "#8FBCFF",
                    }}
                  >
                    {"PATHWAY"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-primary), system-ui, sans-serif",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#FFFFFF",
                    }}
                  >
                    {"Paid Internship*"}
                  </div>
                </div>
              </div>
              <div data-hero="5"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "14px",
                  paddingTop: "4px",
                }}
              >
                <a data-btn=""
                  href="https://docs.google.com/forms/d/e/1FAIpQLScvuS73HQm3prhdjtvcguCEV1R7rN_PJFMXetKD0bM7gwounw/viewform"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    minHeight: "54px",
                    padding: "0 28px",
                    borderRadius: "9999px",
                    background: "#F7C028",
                    color: "#121212",
                    border: "2px solid transparent",
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "700",
                    fontSize: "16px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    boxSizing: "border-box",
                  }}
                >
                  {"Apply Now"}
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#121212"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div data-hero="6" data-tilt=""
              style={{ flex: "1 1 480px", minWidth: "0", position: "relative" }}
            >
              <div data-float=""
                style={{
                  position: "relative",
                  borderRadius: "22px",
                  padding: "3px",
                  background:
                    "linear-gradient(135deg, #8A5DFF 0%, #3D8BFF 100%)",
                  boxShadow: "0 30px 70px rgba(61,139,255,0.25)",
                }}
              >
                <div data-scan=""
                  style={{
                    borderRadius: "19px",
                    overflow: "hidden",
                    background: "#04071A",
                  }}
                >
                  <svg
                    role="img"
                    aria-label="3D CAD software showing a drone model with dimensions"
                    viewBox="252 112 768 478"
                    style={{ display: "block", width: "100%", height: "auto" }}
                  >
                    <defs>
                      <radialGradient id="gP" cx="0.5" cy="0.5" r="0.5">
                        <stop
                          offset="0"
                          stopColor="#6B2CE0"
                          stopOpacity="0.55"
                        />
                        <stop offset="1" stopColor="#6B2CE0" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="gB" cx="0.5" cy="0.5" r="0.5">
                        <stop
                          offset="0"
                          stopColor="#3D8BFF"
                          stopOpacity="0.45"
                        />
                        <stop offset="1" stopColor="#3D8BFF" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="gDesk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#0D1433" />
                        <stop offset="1" stopColor="#060A1C" />
                      </linearGradient>
                      <linearGradient id="gScr" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#0E1A44" />
                        <stop offset="1" stopColor="#0A1232" />
                      </linearGradient>
                      <linearGradient id="gRim" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#3D8BFF" stopOpacity="0" />
                        <stop
                          offset="1"
                          stopColor="#8FBCFF"
                          stopOpacity="0.9"
                        />
                      </linearGradient>
                    </defs>
                    <rect width="1080" height="820" fill="#0A1030" />
                    <ellipse
                      cx="860"
                      cy="200"
                      rx="520"
                      ry="420"
                      fill="url(#gP)"
                    />
                    <ellipse
                      cx="640"
                      cy="360"
                      rx="520"
                      ry="300"
                      fill="url(#gB)"
                    />
                    <rect
                      x="120"
                      y="0"
                      width="4"
                      height="560"
                      fill="#6B2CE0"
                      opacity="0.5"
                    />
                    <rect
                      x="1010"
                      y="0"
                      width="4"
                      height="560"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="960"
                      y="0"
                      width="4"
                      height="560"
                      fill="#8A5DFF"
                      opacity="0.35"
                    />
                    <line
                      x1="0"
                      y1="60"
                      x2="1080"
                      y2="60"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="120"
                      x2="1080"
                      y2="120"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="180"
                      x2="1080"
                      y2="180"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="240"
                      x2="1080"
                      y2="240"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="300"
                      x2="1080"
                      y2="300"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="360"
                      x2="1080"
                      y2="360"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="420"
                      x2="1080"
                      y2="420"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="480"
                      x2="1080"
                      y2="480"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="540"
                      x2="1080"
                      y2="540"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="60"
                      y1="0"
                      x2="60"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="120"
                      y1="0"
                      x2="120"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="180"
                      y1="0"
                      x2="180"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="240"
                      y1="0"
                      x2="240"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="300"
                      y1="0"
                      x2="300"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="360"
                      y1="0"
                      x2="360"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="420"
                      y1="0"
                      x2="420"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="480"
                      y1="0"
                      x2="480"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="540"
                      y1="0"
                      x2="540"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="600"
                      y1="0"
                      x2="600"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="660"
                      y1="0"
                      x2="660"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="720"
                      y1="0"
                      x2="720"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="780"
                      y1="0"
                      x2="780"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="840"
                      y1="0"
                      x2="840"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="900"
                      y1="0"
                      x2="900"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="960"
                      y1="0"
                      x2="960"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="1020"
                      y1="0"
                      x2="1020"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <line
                      x1="1080"
                      y1="0"
                      x2="1080"
                      y2="600"
                      stroke="#3D8BFF"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                    <rect
                      x="0"
                      y="640"
                      width="1080"
                      height="180"
                      fill="url(#gDesk)"
                    />
                    <rect
                      x="0"
                      y="639"
                      width="1080"
                      height="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-1440"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-1310"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-1180"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-1050"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-920"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-790"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-660"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-530"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-400"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-270"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-140"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="-10"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="120"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="250"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="380"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="510"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="640"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="770"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="900"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1030"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1160"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1290"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1420"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1550"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1680"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1810"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="1940"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="2070"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="2200"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="2330"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="2460"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="640"
                      y1="640"
                      x2="2590"
                      y2="820"
                      stroke="#3D8BFF"
                      strokeOpacity="0.07"
                    />
                    <ellipse
                      cx="640"
                      cy="660"
                      rx="380"
                      ry="40"
                      fill="#3D8BFF"
                      opacity="0.14"
                    />
                    <rect
                      x="250"
                      y="118"
                      width="760"
                      height="466"
                      rx="18"
                      fill="#04071A"
                      stroke="#2C3E86"
                      strokeWidth="2"
                    />
                    <rect
                      x="264"
                      y="132"
                      width="732"
                      height="436"
                      rx="8"
                      fill="url(#gScr)"
                    />
                    <rect
                      x="264"
                      y="132"
                      width="732"
                      height="34"
                      rx="8"
                      fill="#13214F"
                    />
                    <rect
                      x="280"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="308"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="336"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="364"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="392"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#6B2CE0"
                    />
                    <rect
                      x="420"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="448"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="476"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="504"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="532"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="560"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="588"
                      y="142"
                      width="16"
                      height="14"
                      rx="3"
                      fill="#2B3C78"
                    />
                    <rect
                      x="900"
                      y="142"
                      width="80"
                      height="14"
                      rx="7"
                      fill="#2B3C78"
                    />
                    <rect
                      x="264"
                      y="166"
                      width="148"
                      height="402"
                      fill="#0F1A42"
                    />
                    <rect
                      x="278"
                      y="184"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="292"
                      y="184"
                      width="100"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="209"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="209"
                      width="90"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="234"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="234"
                      width="76"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="302"
                      y="259"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="316"
                      y="259"
                      width="70"
                      height="8"
                      rx="4"
                      fill="#6B2CE0"
                    />
                    <rect
                      x="302"
                      y="284"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="316"
                      y="284"
                      width="82"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="309"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="309"
                      width="88"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="278"
                      y="334"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="292"
                      y="334"
                      width="96"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="359"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="359"
                      width="72"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="384"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="384"
                      width="84"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="302"
                      y="409"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="316"
                      y="409"
                      width="64"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="278"
                      y="434"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="292"
                      y="434"
                      width="90"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="459"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="459"
                      width="78"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="484"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="484"
                      width="70"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="278"
                      y="509"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="292"
                      y="509"
                      width="86"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="290"
                      y="534"
                      width="8"
                      height="8"
                      rx="2"
                      fill="#3D8BFF"
                      opacity="0.55"
                    />
                    <rect
                      x="304"
                      y="534"
                      width="74"
                      height="8"
                      rx="4"
                      fill="#26386F"
                    />
                    <rect
                      x="876"
                      y="166"
                      width="120"
                      height="402"
                      fill="#0F1A42"
                    />
                    <rect
                      x="890"
                      y="186"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="200"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="200"
                      width="30"
                      height="6"
                      rx="3"
                      fill="#8A5DFF"
                    />
                    <rect
                      x="890"
                      y="226"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="240"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="240"
                      width="53"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <rect
                      x="890"
                      y="266"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="280"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="280"
                      width="76"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <rect
                      x="890"
                      y="306"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="320"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="320"
                      width="44"
                      height="6"
                      rx="3"
                      fill="#8A5DFF"
                    />
                    <rect
                      x="890"
                      y="346"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="360"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="360"
                      width="67"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <rect
                      x="890"
                      y="386"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="400"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="400"
                      width="35"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <rect
                      x="890"
                      y="426"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="440"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="440"
                      width="58"
                      height="6"
                      rx="3"
                      fill="#8A5DFF"
                    />
                    <rect
                      x="890"
                      y="466"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="480"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="480"
                      width="81"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <rect
                      x="890"
                      y="506"
                      width="48"
                      height="7"
                      rx="3.5"
                      fill="#26386F"
                    />
                    <rect
                      x="890"
                      y="520"
                      width="92"
                      height="6"
                      rx="3"
                      fill="#1A2858"
                    />
                    <rect
                      x="890"
                      y="520"
                      width="49"
                      height="6"
                      rx="3"
                      fill="#3D8BFF"
                    />
                    <line
                      x1="434"
                      y1="166"
                      x2="434"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="466"
                      y1="166"
                      x2="466"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="498"
                      y1="166"
                      x2="498"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="530"
                      y1="166"
                      x2="530"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="562"
                      y1="166"
                      x2="562"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="594"
                      y1="166"
                      x2="594"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="626"
                      y1="166"
                      x2="626"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="658"
                      y1="166"
                      x2="658"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="690"
                      y1="166"
                      x2="690"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="722"
                      y1="166"
                      x2="722"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="754"
                      y1="166"
                      x2="754"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="786"
                      y1="166"
                      x2="786"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="818"
                      y1="166"
                      x2="818"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="850"
                      y1="166"
                      x2="850"
                      y2="568"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="182"
                      x2="876"
                      y2="182"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="214"
                      x2="876"
                      y2="214"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="246"
                      x2="876"
                      y2="246"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="278"
                      x2="876"
                      y2="278"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="310"
                      x2="876"
                      y2="310"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="342"
                      x2="876"
                      y2="342"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="374"
                      x2="876"
                      y2="374"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="406"
                      x2="876"
                      y2="406"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="438"
                      x2="876"
                      y2="438"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="470"
                      x2="876"
                      y2="470"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="502"
                      x2="876"
                      y2="502"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="534"
                      x2="876"
                      y2="534"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <line
                      x1="412"
                      y1="566"
                      x2="876"
                      y2="566"
                      stroke="#8FBCFF"
                      strokeOpacity="0.07"
                    />
                    <path
                      d="M838 186 L856 196 L856 216 L838 226 L820 216 L820 196 Z M838 186 L838 206 M838 206 L856 196 M838 206 L820 196"
                      fill="rgba(61,139,255,0.12)"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="444"
                      y1="540"
                      x2="474"
                      y2="548"
                      stroke="#F15A29"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="444"
                      y1="540"
                      x2="444"
                      y2="510"
                      stroke="#8BC34A"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="444"
                      y1="540"
                      x2="426"
                      y2="554"
                      stroke="#3D8BFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="560"
                      y2="318"
                      stroke="#16245A"
                      strokeWidth="9.84"
                      strokeLinecap="round"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="560"
                      y2="318"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                      strokeOpacity="0.9"
                    />
                    <line
                      x1="645"
                      y1="364"
                      x2="560"
                      y2="313.9"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="376"
                      x2="560"
                      y2="322.1"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="730"
                      y2="318"
                      stroke="#16245A"
                      strokeWidth="9.84"
                      strokeLinecap="round"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="730"
                      y2="318"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                      strokeOpacity="0.9"
                    />
                    <line
                      x1="645"
                      y1="364"
                      x2="730"
                      y2="313.9"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="376"
                      x2="730"
                      y2="322.1"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="538"
                      y2="418"
                      stroke="#16245A"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="538"
                      y2="418"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                      strokeOpacity="0.9"
                    />
                    <line
                      x1="645"
                      y1="364"
                      x2="538"
                      y2="413"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="376"
                      x2="538"
                      y2="423"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="752"
                      y2="418"
                      stroke="#16245A"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1="645"
                      y1="370"
                      x2="752"
                      y2="418"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                      strokeOpacity="0.9"
                    />
                    <line
                      x1="645"
                      y1="364"
                      x2="752"
                      y2="413"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="645"
                      y1="376"
                      x2="752"
                      y2="423"
                      stroke="#8FBCFF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <ellipse
                      cx="560"
                      cy="318"
                      rx="54.12"
                      ry="17.22"
                      fill="rgba(61,139,255,0.07)"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="560"
                      cy="318"
                      rx="38.9664"
                      ry="12.398399999999999"
                      fill="none"
                      stroke="#8FBCFF"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="552.62"
                      y="318"
                      width="14.76"
                      height="13.12"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="560"
                      cy="331.12"
                      rx="7.38"
                      ry="2.46"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="560"
                      cy="318"
                      rx="7.38"
                      ry="2.46"
                      fill="#1E2F6E"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M560 318 Q584.1566782025434 315.8775537623323 608.3 323.6"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M560 318 Q535.8433217974566 310.28244623766767 511.7 312.4"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="730"
                      cy="318"
                      rx="54.12"
                      ry="17.22"
                      fill="rgba(61,139,255,0.07)"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="730"
                      cy="318"
                      rx="38.9664"
                      ry="12.398399999999999"
                      fill="none"
                      stroke="#8FBCFF"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="722.62"
                      y="318"
                      width="14.76"
                      height="13.12"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="730"
                      cy="331.12"
                      rx="7.38"
                      ry="2.46"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="730"
                      cy="318"
                      rx="7.38"
                      ry="2.46"
                      fill="#1E2F6E"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M730 318 Q754.1566782025434 315.8775537623323 778.3 323.6"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M730 318 Q705.8433217974566 310.28244623766767 681.7 312.4"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="538"
                      cy="418"
                      rx="66"
                      ry="21"
                      fill="rgba(61,139,255,0.07)"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="538"
                      cy="418"
                      rx="47.519999999999996"
                      ry="15.12"
                      fill="none"
                      stroke="#8FBCFF"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="529"
                      y="418"
                      width="18"
                      height="16"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="538"
                      cy="434"
                      rx="9"
                      ry="3"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="538"
                      cy="418"
                      rx="9"
                      ry="3"
                      fill="#1E2F6E"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M538 418 Q567.4593636616382 415.41165092967356 596.9 424.8"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M538 418 Q508.54063633836176 408.58834907032644 479.1 411.2"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <ellipse
                      cx="752"
                      cy="418"
                      rx="66"
                      ry="21"
                      fill="rgba(61,139,255,0.07)"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="752"
                      cy="418"
                      rx="47.519999999999996"
                      ry="15.12"
                      fill="none"
                      stroke="#8FBCFF"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                      strokeDasharray="4 4"
                    />
                    <rect
                      x="743"
                      y="418"
                      width="18"
                      height="16"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="752"
                      cy="434"
                      rx="9"
                      ry="3"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="752"
                      cy="418"
                      rx="9"
                      ry="3"
                      fill="#1E2F6E"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M752 418 Q781.4593636616382 415.41165092967356 810.9 424.8"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M752 418 Q722.5406363383618 408.58834907032644 693.1 411.2"
                      fill="none"
                      stroke="#C8ADFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M583 374 Q587 348 645 342 Q703 348 707 374 Q701 400 645 404 Q589 400 583 374 Z"
                      fill="rgba(107,44,224,0.32)"
                      stroke="#A785FF"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="645"
                      cy="364"
                      rx="40"
                      ry="16"
                      fill="rgba(107,44,224,0.35)"
                      stroke="#A785FF"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M605 364 Q645 380 685 364 M589 378 Q645 396 701 378 M645 342 L645 404"
                      fill="none"
                      stroke="#A785FF"
                      strokeWidth="0.9"
                      strokeOpacity="0.7"
                    />
                    <rect
                      x="639"
                      y="402"
                      width="12"
                      height="10"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="645"
                      cy="422"
                      r="12"
                      fill="#16245A"
                      stroke="#8FBCFF"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx="645"
                      cy="422"
                      r="5.5"
                      fill="#3D8BFF"
                      stroke="#C8ADFF"
                      strokeWidth="1"
                    />
                    <rect
                      x="575"
                      y="336"
                      width="8"
                      height="8"
                      fill="#0A1030"
                      stroke="#F7C028"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="707"
                      y="336"
                      width="8"
                      height="8"
                      fill="#0A1030"
                      stroke="#F7C028"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="575"
                      y="404"
                      width="8"
                      height="8"
                      fill="#0A1030"
                      stroke="#F7C028"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="707"
                      y="404"
                      width="8"
                      height="8"
                      fill="#0A1030"
                      stroke="#F7C028"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="579"
                      y="340"
                      width="132"
                      height="68"
                      fill="none"
                      stroke="#F7C028"
                      strokeWidth="1"
                      strokeDasharray="5 4"
                      strokeOpacity="0.8"
                    />
                    <line
                      x1="506"
                      y1="262"
                      x2="784"
                      y2="262"
                      stroke="#C0CCE4"
                      strokeWidth="1"
                    />
                    <line
                      x1="506"
                      y1="254"
                      x2="506"
                      y2="270"
                      stroke="#C0CCE4"
                    />
                    <line
                      x1="784"
                      y1="254"
                      x2="784"
                      y2="270"
                      stroke="#C0CCE4"
                    />
                    <line
                      x1="506"
                      y1="270"
                      x2="506"
                      y2="312"
                      stroke="#C0CCE4"
                      strokeOpacity="0.35"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="784"
                      y1="270"
                      x2="784"
                      y2="312"
                      stroke="#C0CCE4"
                      strokeOpacity="0.35"
                      strokeDasharray="3 3"
                    />
                    <rect
                      x="610"
                      y="251"
                      width="70"
                      height="22"
                      rx="4"
                      fill="#0A1232"
                    />
                    <text
                      x="645"
                      y="267"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fill="#E6EBF4"
                      style={{ fontFamily: "var(--font-primary), sans-serif" }}
                    >
                      {"350 mm"}
                    </text>
                    <line
                      x1="752"
                      y1="418"
                      x2="812"
                      y2="478"
                      stroke="#C0CCE4"
                      strokeWidth="1"
                    />
                    <line
                      x1="812"
                      y1="478"
                      x2="852"
                      y2="478"
                      stroke="#C0CCE4"
                      strokeWidth="1"
                    />
                    <text
                      x="818"
                      y="472"
                      fontSize="12"
                      fontWeight="600"
                      fill="#E6EBF4"
                      style={{ fontFamily: "var(--font-primary), sans-serif" }}
                    >
                      {"Ø 132"}
                    </text>
                    <path
                      d="M612 584 L668 584 L676 640 L604 640 Z"
                      fill="#070B22"
                      stroke="#2C3E86"
                      strokeWidth="1.5"
                    />
                    <ellipse
                      cx="640"
                      cy="644"
                      rx="130"
                      ry="12"
                      fill="#070B22"
                      stroke="#2C3E86"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M430 690 L790 690 L820 748 L400 748 Z"
                      fill="#0C1434"
                      stroke="#2C3E86"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="437.0"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="452.8"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="468.6"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="484.5"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="500.3"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="516.1"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="531.9"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="547.7"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="563.5"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="579.4"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="595.2"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="611.0"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="626.8"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="642.6"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="658.5"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="674.3"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="690.1"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="705.9"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="721.7"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="737.5"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="753.4"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="769.2"
                      y="698"
                      width="12.8"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="430.0"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="446.5"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="462.9"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="479.4"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="495.8"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="512.3"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="528.7"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="545.2"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="561.6"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="578.1"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="594.5"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="611.0"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="627.5"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="643.9"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="660.4"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="676.8"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="693.3"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="709.7"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="726.2"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="742.6"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="759.1"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="775.5"
                      y="710"
                      width="13.5"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="423.0"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="440.1"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="457.2"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="474.3"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="491.4"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="508.5"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="525.5"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="542.6"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="559.7"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="576.8"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="593.9"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="611.0"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="628.1"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="645.2"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="662.3"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="679.4"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="696.5"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="713.5"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="730.6"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="747.7"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="764.8"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="781.9"
                      y="722"
                      width="14.1"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="416.0"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="433.7"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="451.5"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="469.2"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="486.9"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="504.6"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="522.4"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="540.1"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="557.8"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="575.5"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="593.3"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="611.0"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="628.7"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="646.5"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="664.2"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="681.9"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="699.6"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="717.4"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="735.1"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="752.8"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="770.5"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <rect
                      x="788.3"
                      y="734"
                      width="14.7"
                      height="8"
                      rx="1.5"
                      fill="#16224D"
                    />
                    <ellipse
                      cx="868"
                      cy="718"
                      rx="24"
                      ry="15"
                      fill="#0C1434"
                      stroke="#2C3E86"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="868"
                      y1="704"
                      x2="868"
                      y2="714"
                      stroke="#3D8BFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-20 820 L-10 742 Q2 690 70 676 L116 668 Q128 650 128 628 Q96 610 92 560 Q88 488 160 476 Q230 470 240 540 Q246 604 214 632 Q214 652 226 668 L276 678 Q338 694 352 752 L368 820 Z"
                      fill="#03050E"
                    />
                    <path
                      d="M160 476 Q230 470 240 540 Q246 604 214 632 Q214 652 226 668 L276 678 Q338 694 352 752 L368 820"
                      fill="none"
                      stroke="url(#gRim)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M96 540 Q100 486 158 478 Q214 474 232 520 Q200 498 160 500 Q120 504 96 540 Z"
                      fill="#0A0F24"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          background: "#070B20",
          borderTop: "1px solid rgba(143,188,255,0.15)",
          borderBottom: "1px solid rgba(143,188,255,0.15)",
          padding: "56px 0",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          <div data-reveal="" data-i="0" data-card=""
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background: "rgba(18,42,107,0.35)",
              borderRadius: "6px",
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #8FBCFF",
                borderLeft: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #8FBCFF",
                borderRight: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #8FBCFF",
                borderLeft: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #8FBCFF",
                borderRight: "2px solid #8FBCFF",
              }}
            />
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8FBCFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0" }}
            >
              <rect width="20" height="14" x="2" y="3" rx="2" />
              <line x1="8" x2="16" y1="21" y2="21" />
              <line x1="12" x2="12" y1="17" y2="21" />
            </svg>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "21px",
                color: "#FFFFFF",
              }}
            >
              {"2 Months"}
            </h3>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-secondary), sans-serif",
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#C0CCE4",
              }}
            >
              {"Weekday online classes plus weekend hands-on practicals."}
            </p>
          </div>
          <div data-reveal="" data-i="1" data-card=""
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background: "rgba(18,42,107,0.35)",
              borderRadius: "6px",
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #C8ADFF",
                borderLeft: "2px solid #C8ADFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #C8ADFF",
                borderRight: "2px solid #C8ADFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #C8ADFF",
                borderLeft: "2px solid #C8ADFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #C8ADFF",
                borderRight: "2px solid #C8ADFF",
              }}
            />
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C8ADFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0" }}
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "21px",
                color: "#FFFFFF",
              }}
            >
              {"Industry-Led"}
            </h3>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-secondary), sans-serif",
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#C0CCE4",
              }}
            >
              {"Taught by 3DPD professionals and industry experts."}
            </p>
          </div>
          <div data-reveal="" data-i="2" data-card=""
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background: "rgba(18,42,107,0.35)",
              borderRadius: "6px",
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F7C028"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0" }}
            >
              <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              <rect width="20" height="14" x="2" y="6" rx="2" />
            </svg>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "21px",
                color: "#FFFFFF",
              }}
            >
              {"Paid Internship*"}
            </h3>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-secondary), sans-serif",
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#C0CCE4",
              }}
            >
              {
                "Step into industry with 3DPD in Bengaluru after training & selection."
              }
            </p>
          </div>
          <div data-reveal="" data-i="3" data-card=""
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background: "rgba(18,42,107,0.35)",
              borderRadius: "6px",
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #8FBCFF",
                borderLeft: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #8FBCFF",
                borderRight: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #8FBCFF",
                borderLeft: "2px solid #8FBCFF",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #8FBCFF",
                borderRight: "2px solid #8FBCFF",
              }}
            />
            <svg
              aria-hidden="true"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8FBCFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: "0" }}
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <h3
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "21px",
                color: "#FFFFFF",
              }}
            >
              {"Stipend + Stay"}
            </h3>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-secondary), sans-serif",
                fontSize: "16px",
                lineHeight: "1.6",
                color: "#C0CCE4",
              }}
            >
              {"Stipend and accommodation for eligible selected candidates."}
            </p>
          </div>
        </div>
      </section>
      <section
        style={{
          backgroundColor: "#0A1030",
          backgroundImage:
            "linear-gradient(rgba(143,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,188,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "104px 0",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "48px",
          }}
        >
          <div
            style={{
              flex: "1 1 420px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <div data-reveal=""
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div
                className="tag"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                <span style={{ color: "#F7C028" }}>{"01"}</span>
                <span
                  style={{
                    width: "36px",
                    height: "1.5px",
                    background: "#8FBCFF",
                  }}
                />
                {"How you learn"}
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Learn from people who "}
                <span style={{ color: "#A785FF" }}>
                  {"build real products."}
                </span>
              </h2>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div data-reveal="" data-i="0" data-card=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "800",
                    fontSize: "14px",
                    letterSpacing: "0.16em",
                    color: "#F7C028",
                  }}
                >
                  {"2 MONTHS"}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "700",
                    fontSize: "19px",
                    color: "#FFFFFF",
                  }}
                >
                  {"Yuvabe Education × 3DPD"}
                </div>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "Build foundations in 3D Product Design, CAD & 3D Modelling and Product Development."
                  }
                </p>
              </div>
              <div data-reveal="" data-i="1" data-card=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "800",
                    fontSize: "14px",
                    letterSpacing: "0.16em",
                    color: "#F7C028",
                  }}
                >
                  {"ONLINE + WEEKEND"}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "700",
                    fontSize: "19px",
                    color: "#FFFFFF",
                  }}
                >
                  {"Weekday online + weekend practicals"}
                </div>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "Live online learning during the week, followed by practical, hands-on sessions on weekends."
                  }
                </p>
              </div>
              <div data-reveal="" data-i="2" data-card=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderTop: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderLeft: "2px solid #8FBCFF",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    right: "-1px",
                    width: "14px",
                    height: "14px",
                    borderBottom: "2px solid #8FBCFF",
                    borderRight: "2px solid #8FBCFF",
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "800",
                    fontSize: "14px",
                    letterSpacing: "0.16em",
                    color: "#F7C028",
                  }}
                >
                  {"3DPD EXPERTS"}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "700",
                    fontSize: "19px",
                    color: "#FFFFFF",
                  }}
                >
                  {"Training by 3DPD professionals"}
                </div>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "Learn directly from experienced professionals working across real-world product development and advanced manufacturing."
                  }
                </p>
              </div>
            </div>
          </div>
          <div data-reveal="" data-i="1"
            style={{
              flex: "1 1 480px",
              minWidth: "0",
              border: "1px solid rgba(143,188,255,0.3)",
              borderRadius: "6px",
              overflow: "hidden",
              background: "#0C1A45",
            }}
          >
            <svg
              role="img"
              aria-label="Exploded technical drawing of a smart speaker with labelled parts"
              viewBox="40 128 1000 560"
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="24"
                y1="0"
                x2="24"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="48"
                y1="0"
                x2="48"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="72"
                y1="0"
                x2="72"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="96"
                y1="0"
                x2="96"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="120"
                y1="0"
                x2="120"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="144"
                y1="0"
                x2="144"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="168"
                y1="0"
                x2="168"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="192"
                y1="0"
                x2="192"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="216"
                y1="0"
                x2="216"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="240"
                y1="0"
                x2="240"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="264"
                y1="0"
                x2="264"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="288"
                y1="0"
                x2="288"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="312"
                y1="0"
                x2="312"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="336"
                y1="0"
                x2="336"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="360"
                y1="0"
                x2="360"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="384"
                y1="0"
                x2="384"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="408"
                y1="0"
                x2="408"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="432"
                y1="0"
                x2="432"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="456"
                y1="0"
                x2="456"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="480"
                y1="0"
                x2="480"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="504"
                y1="0"
                x2="504"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="528"
                y1="0"
                x2="528"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="552"
                y1="0"
                x2="552"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="576"
                y1="0"
                x2="576"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="600"
                y1="0"
                x2="600"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="624"
                y1="0"
                x2="624"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="648"
                y1="0"
                x2="648"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="672"
                y1="0"
                x2="672"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="696"
                y1="0"
                x2="696"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="720"
                y1="0"
                x2="720"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="744"
                y1="0"
                x2="744"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="768"
                y1="0"
                x2="768"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="792"
                y1="0"
                x2="792"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="816"
                y1="0"
                x2="816"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="840"
                y1="0"
                x2="840"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="864"
                y1="0"
                x2="864"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="888"
                y1="0"
                x2="888"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="912"
                y1="0"
                x2="912"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="936"
                y1="0"
                x2="936"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="960"
                y1="0"
                x2="960"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="984"
                y1="0"
                x2="984"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="1008"
                y1="0"
                x2="1008"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="1032"
                y1="0"
                x2="1032"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="1056"
                y1="0"
                x2="1056"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="1080"
                y1="0"
                x2="1080"
                y2="700"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="0"
                x2="1080"
                y2="0"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="24"
                x2="1080"
                y2="24"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="48"
                x2="1080"
                y2="48"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="72"
                x2="1080"
                y2="72"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="96"
                x2="1080"
                y2="96"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="120"
                x2="1080"
                y2="120"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="144"
                x2="1080"
                y2="144"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="168"
                x2="1080"
                y2="168"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="192"
                x2="1080"
                y2="192"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="216"
                x2="1080"
                y2="216"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="240"
                x2="1080"
                y2="240"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="264"
                x2="1080"
                y2="264"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="288"
                x2="1080"
                y2="288"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="312"
                x2="1080"
                y2="312"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="336"
                x2="1080"
                y2="336"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="360"
                x2="1080"
                y2="360"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="384"
                x2="1080"
                y2="384"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="408"
                x2="1080"
                y2="408"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="432"
                x2="1080"
                y2="432"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="456"
                x2="1080"
                y2="456"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="480"
                x2="1080"
                y2="480"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="504"
                x2="1080"
                y2="504"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="528"
                x2="1080"
                y2="528"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="552"
                x2="1080"
                y2="552"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="576"
                x2="1080"
                y2="576"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="600"
                x2="1080"
                y2="600"
                stroke="#8FBCFF"
                strokeOpacity="0.16"
              />
              <line
                x1="0"
                y1="624"
                x2="1080"
                y2="624"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="648"
                x2="1080"
                y2="648"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="672"
                x2="1080"
                y2="672"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <line
                x1="0"
                y1="696"
                x2="1080"
                y2="696"
                stroke="#8FBCFF"
                strokeOpacity="0.06"
              />
              <rect
                x="40"
                y="128"
                width="1000"
                height="560"
                fill="none"
                stroke="#CFE0FF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect
                x="48"
                y="136"
                width="984"
                height="544"
                fill="none"
                stroke="#CFE0FF"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              <line
                x1="420"
                y1="168"
                x2="420"
                y2="660"
                stroke="#F7C028"
                strokeOpacity="0.7"
                strokeWidth="1.2"
                strokeDasharray="14 5 3 5"
              />
              <path
                d="M302 602 L302 616 A118 40.120000000000005 0 0 0 538 616 L538 602 A118 40.120000000000005 0 0 1 302 602 Z"
                fill="rgba(143,188,255,0.07)"
                stroke="#E6F0FF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="420"
                cy="602"
                rx="118"
                ry="40.1"
                fill="#0E1E52"
                stroke="#E6F0FF"
                strokeWidth="1.6"
              />
              <ellipse
                cx="420"
                cy="602"
                rx="118"
                ry="40.1"
                fill="rgba(143,188,255,0.07)"
              />
              <ellipse
                cx="420"
                cy="602"
                rx="80"
                ry="27.2"
                fill="none"
                stroke="#E6F0FF"
                strokeOpacity="0.5"
                strokeDasharray="4 4"
              />
              <path
                d="M310 432 L310 560 A110 37.400000000000006 0 0 0 530 560 L530 432 A110 37.400000000000006 0 0 1 310 432 Z"
                fill="rgba(143,188,255,0.07)"
                stroke="#E6F0FF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="420"
                cy="432"
                rx="110"
                ry="37.4"
                fill="#0E1E52"
                stroke="#E6F0FF"
                strokeWidth="1.6"
              />
              <ellipse
                cx="420"
                cy="432"
                rx="110"
                ry="37.4"
                fill="rgba(143,188,255,0.07)"
              />
              <ellipse
                cx="420"
                cy="432"
                rx="100"
                ry="34.0"
                fill="none"
                stroke="#E6F0FF"
                strokeOpacity="0.6"
              />
              <circle
                cx="319.9"
                cy="463.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="469.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="474.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="479.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="483.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="487.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="490.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="492.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="493.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="493.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="492.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="490.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="488.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="485.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="481.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="476.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="471.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="465.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="476.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="482.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="487.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="492.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="496.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="500.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="503.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="505.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="506.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="506.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="505.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="503.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="501.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="498.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="494.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="489.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="484.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="478.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="489.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="495.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="500.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="505.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="509.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="513.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="516.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="518.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="519.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="519.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="518.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="516.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="514.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="511.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="507.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="502.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="497.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="491.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="502.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="508.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="513.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="518.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="522.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="526.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="529.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="531.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="532.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="532.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="531.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="529.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="527.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="524.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="520.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="515.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="510.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="504.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="515.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="521.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="526.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="531.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="535.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="539.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="542.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="544.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="545.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="545.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="544.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="542.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="540.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="537.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="533.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="528.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="523.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="517.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="528.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="534.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="539.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="544.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="548.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="552.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="555.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="557.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="558.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="558.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="557.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="555.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="553.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="550.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="546.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="541.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="536.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="530.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="541.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="547.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="552.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="557.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="561.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="565.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="568.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="570.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="571.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="571.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="570.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="568.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="566.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="563.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="559.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="554.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="549.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="543.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="319.9"
                cy="554.8"
                r="0.82"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="324.5"
                cy="560.4"
                r="1.13"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="331.4"
                cy="565.7"
                r="1.39"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="340.5"
                cy="570.5"
                r="1.59"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="351.5"
                cy="574.8"
                r="1.76"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="364.3"
                cy="578.4"
                r="1.89"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="378.4"
                cy="581.2"
                r="1.99"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="393.5"
                cy="583.1"
                r="2.06"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="409.3"
                cy="584.2"
                r="2.09"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="425.4"
                cy="584.3"
                r="2.10"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="441.3"
                cy="583.6"
                r="2.07"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="456.7"
                cy="581.9"
                r="2.02"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="471.1"
                cy="579.4"
                r="1.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="484.4"
                cy="576.1"
                r="1.81"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="496.0"
                cy="572.0"
                r="1.65"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="505.8"
                cy="567.4"
                r="1.46"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="513.5"
                cy="562.2"
                r="1.22"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <circle
                cx="518.8"
                cy="556.7"
                r="0.93"
                fill="#E6F0FF"
                fillOpacity="0.55"
              />
              <path
                d="M324 352 L324 362 A96 32.64 0 0 0 516 362 L516 352 A96 32.64 0 0 1 324 352 Z"
                fill="rgba(107,44,224,0.32)"
                stroke="#C8ADFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <ellipse
                cx="420"
                cy="352"
                rx="96"
                ry="32.6"
                fill="#0E1E52"
                stroke="#C8ADFF"
                strokeWidth="2"
              />
              <ellipse
                cx="420"
                cy="352"
                rx="96"
                ry="32.6"
                fill="rgba(107,44,224,0.32)"
              />
              <ellipse
                cx="420"
                cy="356"
                rx="74"
                ry="25.2"
                fill="none"
                stroke="#C8ADFF"
                strokeWidth="1.3"
              />
              <ellipse
                cx="420"
                cy="362"
                rx="50"
                ry="17.0"
                fill="rgba(107,44,224,0.35)"
                stroke="#C8ADFF"
                strokeWidth="1.3"
              />
              <ellipse
                cx="420"
                cy="367"
                rx="26"
                ry="8.8"
                fill="none"
                stroke="#C8ADFF"
                strokeWidth="1.3"
              />
              <ellipse
                cx="420"
                cy="370"
                rx="10"
                ry="3.4"
                fill="rgba(107,44,224,0.35)"
                stroke="#C8ADFF"
                strokeWidth="1.3"
              />
              <path
                d="M320 282 L320 288 A100 34.0 0 0 0 520 288 L520 282 A100 34.0 0 0 1 320 282 Z"
                fill="rgba(61,139,255,0.12)"
                stroke="#8FBCFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="420"
                cy="282"
                rx="100"
                ry="34.0"
                fill="#0E1E52"
                stroke="#8FBCFF"
                strokeWidth="1.6"
              />
              <ellipse
                cx="420"
                cy="282"
                rx="100"
                ry="34.0"
                fill="rgba(61,139,255,0.12)"
              />
              <path
                d="M380.0 260.0 L414.8 280.0 L395.7 291.0 L360.9 271.0 Z"
                fill="rgba(247,192,40,0.25)"
                stroke="#F7C028"
                strokeWidth="1.2"
              />
              <path
                d="M438.0 270.0 L460.6 283.0 L448.4 290.0 L425.8 277.0 Z"
                fill="rgba(61,139,255,0.3)"
                stroke="#8FBCFF"
                strokeWidth="1.2"
              />
              <path
                d="M350.0 284.0 L369.1 295.0 L358.7 301.0 L339.6 290.0 Z"
                fill="rgba(61,139,255,0.3)"
                stroke="#8FBCFF"
                strokeWidth="1.2"
              />
              <line
                x1="410"
                y1="292"
                x2="460"
                y2="280"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <line
                x1="418"
                y1="294"
                x2="468"
                y2="282"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <line
                x1="426"
                y1="296"
                x2="476"
                y2="284"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <line
                x1="434"
                y1="298"
                x2="484"
                y2="286"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <line
                x1="442"
                y1="300"
                x2="492"
                y2="288"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <line
                x1="450"
                y1="302"
                x2="500"
                y2="290"
                stroke="#8FBCFF"
                strokeOpacity="0.5"
              />
              <path
                d="M310 200 L310 216 A110 37.400000000000006 0 0 0 530 216 L530 200 A110 37.400000000000006 0 0 1 310 200 Z"
                fill="rgba(143,188,255,0.07)"
                stroke="#E6F0FF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="420"
                cy="200"
                rx="110"
                ry="37.4"
                fill="#0E1E52"
                stroke="#E6F0FF"
                strokeWidth="1.6"
              />
              <ellipse
                cx="420"
                cy="200"
                rx="110"
                ry="37.4"
                fill="rgba(143,188,255,0.07)"
              />
              <ellipse
                cx="386"
                cy="202"
                rx="13"
                ry="4.5"
                fill="#0E1E52"
                stroke="#F7C028"
                strokeWidth="1.3"
              />
              <ellipse
                cx="420"
                cy="196"
                rx="13"
                ry="4.5"
                fill="#0E1E52"
                stroke="#F7C028"
                strokeWidth="1.3"
              />
              <ellipse
                cx="454"
                cy="202"
                rx="13"
                ry="4.5"
                fill="#0E1E52"
                stroke="#F7C028"
                strokeWidth="1.3"
              />
              <ellipse
                cx="420"
                cy="200"
                rx="88"
                ry="29.9"
                fill="none"
                stroke="#E6F0FF"
                strokeOpacity="0.45"
              />
              <circle cx="302" cy="610" r="3.5" fill="#CFE0FF" />
              <line
                x1="302"
                y1="610"
                x2="272"
                y2="640"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <line
                x1="272"
                y1="640"
                x2="90"
                y2="640"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <text
                x="90"
                y="632"
                fontSize="15"
                fontWeight="700"
                letterSpacing="1.6"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"05"}
              </text>
              <text
                x="120"
                y="632"
                fontSize="15"
                fontWeight="600"
                letterSpacing="1.6"
                fill="#CFE0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"BASE"}
              </text>
              <circle cx="530" cy="200" r="3.5" fill="#CFE0FF" />
              <line
                x1="530"
                y1="200"
                x2="570"
                y2="176"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <line
                x1="570"
                y1="176"
                x2="652"
                y2="176"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <text
                x="660"
                y="181"
                fontSize="15"
                fontWeight="700"
                letterSpacing="1.6"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"01"}
              </text>
              <text
                x="690"
                y="181"
                fontSize="15"
                fontWeight="600"
                letterSpacing="1.6"
                fill="#CFE0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"TOP CAP"}
              </text>
              <circle cx="520" cy="282" r="3.5" fill="#CFE0FF" />
              <line
                x1="520"
                y1="282"
                x2="560"
                y2="258"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <line
                x1="560"
                y1="258"
                x2="652"
                y2="258"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <text
                x="660"
                y="263"
                fontSize="15"
                fontWeight="700"
                letterSpacing="1.6"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"02"}
              </text>
              <text
                x="690"
                y="263"
                fontSize="15"
                fontWeight="600"
                letterSpacing="1.6"
                fill="#CFE0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"PCB · ELECTRONICS"}
              </text>
              <circle cx="516" cy="352" r="3.5" fill="#C8ADFF" />
              <line
                x1="516"
                y1="352"
                x2="556"
                y2="328"
                stroke="#C8ADFF"
                strokeWidth="1.2"
              />
              <line
                x1="556"
                y1="328"
                x2="652"
                y2="328"
                stroke="#C8ADFF"
                strokeWidth="1.2"
              />
              <text
                x="660"
                y="333"
                fontSize="15"
                fontWeight="700"
                letterSpacing="1.6"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"03"}
              </text>
              <text
                x="690"
                y="333"
                fontSize="15"
                fontWeight="600"
                letterSpacing="1.6"
                fill="#C8ADFF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"ACOUSTIC DRIVER"}
              </text>
              <circle cx="530" cy="470" r="3.5" fill="#CFE0FF" />
              <line
                x1="530"
                y1="470"
                x2="570"
                y2="446"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <line
                x1="570"
                y1="446"
                x2="652"
                y2="446"
                stroke="#CFE0FF"
                strokeWidth="1.2"
              />
              <text
                x="660"
                y="451"
                fontSize="15"
                fontWeight="700"
                letterSpacing="1.6"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"04"}
              </text>
              <text
                x="690"
                y="451"
                fontSize="15"
                fontWeight="600"
                letterSpacing="1.6"
                fill="#CFE0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"HOUSING + GRILLE"}
              </text>
              <line
                x1="256"
                y1="200"
                x2="256"
                y2="616"
                stroke="#CFE0FF"
                strokeWidth="1"
              />
              <line x1="248" y1="200" x2="264" y2="200" stroke="#CFE0FF" />
              <line x1="248" y1="616" x2="264" y2="616" stroke="#CFE0FF" />
              <line
                x1="264"
                y1="200"
                x2="310"
                y2="200"
                stroke="#CFE0FF"
                strokeOpacity="0.35"
                strokeDasharray="3 3"
              />
              <line
                x1="264"
                y1="616"
                x2="302"
                y2="616"
                stroke="#CFE0FF"
                strokeOpacity="0.35"
                strokeDasharray="3 3"
              />
              <rect x="232" y="384" width="48" height="50" fill="#0C1A45" />
              <text
                x="256"
                y="409"
                transform="rotate(-90 256 409)"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="14"
                fontWeight="600"
                fill="#E6F0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"H 186"}
              </text>
              <line x1="302" y1="664" x2="538" y2="664" stroke="#CFE0FF" />
              <line x1="302" y1="656" x2="302" y2="672" stroke="#CFE0FF" />
              <line x1="538" y1="656" x2="538" y2="672" stroke="#CFE0FF" />
              <rect x="386" y="654" width="68" height="20" fill="#0C1A45" />
              <text
                x="420"
                y="669"
                textAnchor="middle"
                fontSize="14"
                fontWeight="600"
                fill="#E6F0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"Ø 236"}
              </text>
              <text
                x="64"
                y="166"
                fontSize="13"
                fontWeight="600"
                letterSpacing="2"
                fill="#8FBCFF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"EXPLODED VIEW · SCALE 1:2"}
              </text>
            </svg>
          </div>
        </div>
      </section>
      <section style={{ background: "#070B20", padding: "104px 0" }}>
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: "680px",
            }}
          >
            <div data-reveal=""
              className="tag"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "700",
                fontSize: "13px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#8FBCFF",
              }}
            >
              <span style={{ color: "#F7C028" }}>{"02"}</span>
              <span
                style={{
                  width: "36px",
                  height: "1.5px",
                  background: "#8FBCFF",
                }}
              />
              {"What you learn · Months 01–02"}
            </div>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "clamp(30px, 4vw, 48px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {"From first sketch to "}
              <span style={{ color: "#A785FF" }}>{"finished product."}</span>
            </h2>
          </div>
          <div style={{ position: "relative" }}>
            <div data-draw=""
              className="step-line"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "0",
                right: "0",
                top: "27px",
                borderTop: "2px dashed rgba(143,188,255,0.4)",
              }}
            />
            <ol
              style={{
                position: "relative",
                listStyle: "none",
                margin: "0",
                padding: "0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "18px",
              }}
            >
              <li data-reveal="" data-i="0" data-step=""
                className="step"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "#0A1030",
                    border: "2px solid #8A5DFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8ADFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M12 20h9" />
                    <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                  </svg>
                </div>
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(143,188,255,0.28)",
                    background: "rgba(18,42,107,0.35)",
                    borderRadius: "6px",
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "14px",
                        letterSpacing: "0.14em",
                        color: "#F7C028",
                      }}
                    >
                      {"01"}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "23px",
                        color: "#FFFFFF",
                      }}
                    >
                      {"Design"}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0",
                      padding: "0",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Product Design Fundamentals"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Design Thinking"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Materials & Manufacturing Basics"}
                    </li>
                  </ul>
                </div>
              </li>
              <li data-reveal="" data-i="1" data-step=""
                className="step"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "#0A1030",
                    border: "2px solid #8A5DFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8ADFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                  </svg>
                </div>
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(143,188,255,0.28)",
                    background: "rgba(18,42,107,0.35)",
                    borderRadius: "6px",
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "14px",
                        letterSpacing: "0.14em",
                        color: "#F7C028",
                      }}
                    >
                      {"02"}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "23px",
                        color: "#FFFFFF",
                      }}
                    >
                      {"Model"}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0",
                      padding: "0",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"3D Modelling"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"SolidWorks"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Assemblies & Mechanisms"}
                    </li>
                  </ul>
                </div>
              </li>
              <li data-reveal="" data-i="2" data-step=""
                className="step"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "#0A1030",
                    border: "2px solid #8A5DFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8ADFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                    <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                    <rect x="6" y="14" width="12" height="8" rx="1" />
                  </svg>
                </div>
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(143,188,255,0.28)",
                    background: "rgba(18,42,107,0.35)",
                    borderRadius: "6px",
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "14px",
                        letterSpacing: "0.14em",
                        color: "#F7C028",
                      }}
                    >
                      {"03"}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "23px",
                        color: "#FFFFFF",
                      }}
                    >
                      {"Make"}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0",
                      padding: "0",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Prototyping"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"3D Printing"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Design for Manufacturing"}
                    </li>
                  </ul>
                </div>
              </li>
              <li data-reveal="" data-i="3" data-step=""
                className="step"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "#0A1030",
                    border: "2px solid #8A5DFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8ADFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                </div>
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(143,188,255,0.28)",
                    background: "rgba(18,42,107,0.35)",
                    borderRadius: "6px",
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "14px",
                        letterSpacing: "0.14em",
                        color: "#F7C028",
                      }}
                    >
                      {"04"}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "23px",
                        color: "#FFFFFF",
                      }}
                    >
                      {"Build"}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0",
                      padding: "0",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Real-World Projects"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Capstone Project"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Portfolio Development"}
                    </li>
                  </ul>
                </div>
              </li>
              <li data-reveal="" data-i="4" data-step=""
                className="step"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "#F7C028",
                    border: "2px solid #F7C028",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#121212"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <div
                  style={{
                    position: "relative",
                    border: "1px solid rgba(143,188,255,0.28)",
                    background: "rgba(18,42,107,0.35)",
                    borderRadius: "6px",
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "14px",
                        letterSpacing: "0.14em",
                        color: "#F7C028",
                      }}
                    >
                      {"05"}
                    </span>
                    <span
                      style={{
                        fontFamily:
                          "var(--font-primary), system-ui, sans-serif",
                        fontWeight: "800",
                        fontSize: "23px",
                        color: "#FFFFFF",
                      }}
                    >
                      {"Product"}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0",
                      padding: "0",
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Final Product Presentation"}
                    </li>
                    <li
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontFamily: "var(--font-secondary), sans-serif",
                        fontSize: "15px",
                        lineHeight: "1.4",
                        color: "#C0CCE4",
                      }}
                    >
                      <span style={{ color: "#8FBCFF" }}>{"—"}</span>
                      {"Showcase-Ready Work"}
                    </li>
                  </ul>
                </div>
              </li>
            </ol>
          </div>
          <div data-reveal="" data-card=""
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background:
                "linear-gradient(90deg, rgba(107,44,224,0.35) 0%, rgba(61,139,255,0.15) 100%)",
              borderRadius: "6px",
              padding: "32px 36px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "clamp(22px, 2.6vw, 30px)",
                lineHeight: "1.25",
                color: "#FFFFFF",
              }}
            >
              {"NOT JUST LEARNING SOFTWARE. "}
              <span style={{ color: "#F7C028" }}>
                {"UNDERSTANDING HOW PRODUCTS ARE DESIGNED, DEVELOPED AND MADE."}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#0A1030",
          backgroundImage:
            "linear-gradient(rgba(143,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,188,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "104px 0",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: "720px",
            }}
          >
            <div data-reveal=""
              className="tag"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "700",
                fontSize: "13px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#F7C028",
              }}
            >
              <span style={{ color: "#F7C028" }}>{"03"}</span>
              <span
                style={{
                  width: "36px",
                  height: "1.5px",
                  background: "#F7C028",
                }}
              />
              {"Where it leads"}
            </div>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "800",
                fontSize: "clamp(30px, 4vw, 48px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {"Train for free. Get ready to "}
              <span style={{ color: "#F7C028" }}>{"work in Bengaluru."}</span>
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "stretch",
              gap: "20px",
            }}
          >
            <div data-reveal="" data-i="0" data-card=""
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                position: "relative",
                border: "1px solid rgba(143,188,255,0.28)",
                background: "rgba(18,42,107,0.35)",
                borderRadius: "6px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.16em",
                  color: "#8FBCFF",
                }}
              >
                {"STEP 1 · MONTHS 01–02"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "30px",
                  color: "#FFFFFF",
                }}
              >
                {"Learn + Build"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "16px",
                  color: "#C0CCE4",
                }}
              >
                {"Yuvabe Education × 3DPD"}
              </div>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    color: "#E6EBF4",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8FBCFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {"Online learning"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    color: "#E6EBF4",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8FBCFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {"Weekend practicals"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    color: "#E6EBF4",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8FBCFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {"Industry-led training"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    color: "#E6EBF4",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8FBCFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {"Product design projects"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    color: "#E6EBF4",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8FBCFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {"Portfolio development"}
                </li>
              </ul>
            </div>
            <div data-reveal="" data-i="1" data-nudge=""
              className="path-arrow"
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 48px",
              }}
            >
              <svg
                aria-hidden="true"
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F7C028"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: "0" }}
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
            <div data-reveal="" data-i="2" data-card=""
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                position: "relative",
                borderRadius: "6px",
                background: "#F7C028",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                color: "#121212",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.16em",
                }}
              >
                {"STEP 2 · AFTER TRAINING & SELECTION"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "30px",
                }}
              >
                {"Work + Experience"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "16px",
                  fontWeight: "800",
                }}
              >
                {"3DPD Paid Internship*"}
              </div>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#121212"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                  </svg>
                  {"Stipend"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#121212"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  {"Accommodation"}
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#121212"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {"Based at 3DPD, Bengaluru, Karnataka"}
                </li>
              </ul>
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "15px",
                  lineHeight: "1.55",
                }}
              >
                {
                  "Gain hands-on exposure to a real industrial environment and understand how product design connects with manufacturing."
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#070B20", padding: "104px 0" }}>
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px 48px",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div data-reveal=""
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                maxWidth: "640px",
              }}
            >
              <div
                className="tag"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                <span style={{ color: "#F7C028" }}>{"04"}</span>
                <span
                  style={{
                    width: "36px",
                    height: "1.5px",
                    background: "#8FBCFF",
                  }}
                />
                {"Industry partner"}
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"The industry behind "}
                <span style={{ color: "#A785FF" }}>{"the learning."}</span>
              </h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <img
                src="/3d/3dpd-logo-dark.png"
                alt="3DPD logo"
                style={{ height: "84px", width: "auto", display: "block" }}
              />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "900",
                    fontSize: "40px",
                    lineHeight: "1",
                    color: "#FFFFFF",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"3DPD"}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "15px",
                    color: "#C0CCE4",
                  }}
                >
                  {"3D Product Development · Engineering Smiles Since 2000"}
                </div>
              </div>
            </div>
          </div>
          <div
            className="stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            <div data-reveal="" data-i="0" data-card=""
              style={{
                position: "relative",
                border: "1px solid rgba(143,188,255,0.28)",
                background: "rgba(18,42,107,0.35)",
                borderRadius: "6px",
                padding: "24px 22px 22px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
                <span
                  style={{
                    flex: "1",
                    height: "1.5px",
                    background: "rgba(143,188,255,0.5)",
                  }}
                />
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
              </div>
              <div data-count=""
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "900",
                  fontSize: "48px",
                  lineHeight: "1",
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                {"25+"}
              </div>
              <div
                style={{
                  marginTop: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.18em",
                  color: "#F7C028",
                }}
              >
                {"YEARS"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "15px",
                  color: "#C0CCE4",
                }}
              >
                {"Engineering experience"}
              </div>
            </div>
            <div data-reveal="" data-i="1" data-card=""
              style={{
                position: "relative",
                border: "1px solid rgba(143,188,255,0.28)",
                background: "rgba(18,42,107,0.35)",
                borderRadius: "6px",
                padding: "24px 22px 22px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
                <span
                  style={{
                    flex: "1",
                    height: "1.5px",
                    background: "rgba(143,188,255,0.5)",
                  }}
                />
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
              </div>
              <div data-count=""
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "900",
                  fontSize: "48px",
                  lineHeight: "1",
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                {"10M+"}
              </div>
              <div
                style={{
                  marginTop: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.18em",
                  color: "#F7C028",
                }}
              >
                {"PARTS"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "15px",
                  color: "#C0CCE4",
                }}
              >
                {"Delivered"}
              </div>
            </div>
            <div data-reveal="" data-i="2" data-card=""
              style={{
                position: "relative",
                border: "1px solid rgba(143,188,255,0.28)",
                background: "rgba(18,42,107,0.35)",
                borderRadius: "6px",
                padding: "24px 22px 22px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
                <span
                  style={{
                    flex: "1",
                    height: "1.5px",
                    background: "rgba(143,188,255,0.5)",
                  }}
                />
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
              </div>
              <div data-count=""
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "900",
                  fontSize: "48px",
                  lineHeight: "1",
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                {"4"}
              </div>
              <div
                style={{
                  marginTop: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.18em",
                  color: "#F7C028",
                }}
              >
                {"CONTINENTS"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "15px",
                  color: "#C0CCE4",
                }}
              >
                {"Served"}
              </div>
            </div>
            <div data-reveal="" data-i="3" data-card=""
              style={{
                position: "relative",
                border: "1px solid rgba(143,188,255,0.28)",
                background: "rgba(18,42,107,0.35)",
                borderRadius: "6px",
                padding: "24px 22px 22px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderTop: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  left: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderLeft: "2px solid #8FBCFF",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-1px",
                  right: "-1px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "2px solid #8FBCFF",
                  borderRight: "2px solid #8FBCFF",
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
                <span
                  style={{
                    flex: "1",
                    height: "1.5px",
                    background: "rgba(143,188,255,0.5)",
                  }}
                />
                <span
                  style={{
                    width: "1.5px",
                    height: "12px",
                    background: "#8FBCFF",
                  }}
                />
              </div>
              <div data-count=""
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "900",
                  fontSize: "48px",
                  lineHeight: "1",
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                }}
              >
                {"18+"}
              </div>
              <div
                style={{
                  marginTop: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.18em",
                  color: "#F7C028",
                }}
              >
                {"TECHNOLOGIES"}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "15px",
                  color: "#C0CCE4",
                }}
              >
                {"Manufacturing"}
              </div>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              border: "1px solid rgba(143,188,255,0.28)",
              background: "rgba(18,42,107,0.35)",
              borderRadius: "6px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
              padding: "32px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderTop: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                left: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderLeft: "2px solid #F7C028",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "14px",
                height: "14px",
                borderBottom: "2px solid #F7C028",
                borderRight: "2px solid #F7C028",
              }}
            />
            <div data-reveal="" data-i="0" data-card=""
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                {"Industries"}
              </div>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "600",
                  fontSize: "16px",
                  color: "#FFFFFF",
                }}
              >
                <li>{"Automotive"}</li>
                <li>{"Aerospace & Defence"}</li>
                <li>{"Healthcare"}</li>
                <li>{"Consumer Electronics"}</li>
                <li>{"General Engineering"}</li>
              </ul>
            </div>
            <div data-reveal="" data-i="1" data-card=""
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                {"Selected industry engagements"}
              </div>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "600",
                  fontSize: "16px",
                  color: "#FFFFFF",
                }}
              >
                <li>{"Tata Motors"}</li>
                <li>{"Mahindra"}</li>
                <li>{"Bajaj"}</li>
                <li>{"Hero Motors"}</li>
              </ul>
            </div>
            <div data-reveal="" data-i="2" data-card=""
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "12px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                {"Preferred vendor relationships"}
              </div>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "600",
                  fontSize: "16px",
                  color: "#FFFFFF",
                }}
              >
                <li>{"Ather Energy"}</li>
                <li>{"Escorts Kubota"}</li>
                <li>{"UD Trucks"}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          backgroundColor: "#0A1030",
          backgroundImage:
            "linear-gradient(rgba(143,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(143,188,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "104px 0",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
          }}
        >
          <div
            style={{
              flex: "1 1 400px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div data-reveal=""
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div
                className="tag"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                <span style={{ color: "#F7C028" }}>{"05"}</span>
                <span
                  style={{
                    width: "36px",
                    height: "1.5px",
                    background: "#8FBCFF",
                  }}
                />
                {"Who should apply"}
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Is this "}
                <span style={{ color: "#A785FF" }}>{"for you?"}</span>
              </h2>
            </div>
            <ul
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <li data-reveal="" data-i="0"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "17px",
                  lineHeight: "1.55",
                  color: "#E6EBF4",
                }}
              >
                <span
                  style={{
                    flexShrink: "0",
                    width: "28px",
                    height: "28px",
                    borderRadius: "4px",
                    border: "1.5px solid #F7C028",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F7C028"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {
                  "Young adults from across Tamil Nadu who want a career in 3D Product Design"
                }
              </li>
              <li data-reveal="" data-i="1"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "17px",
                  lineHeight: "1.55",
                  color: "#E6EBF4",
                }}
              >
                <span
                  style={{
                    flexShrink: "0",
                    width: "28px",
                    height: "28px",
                    borderRadius: "4px",
                    border: "1.5px solid #F7C028",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F7C028"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {
                  "Able to attend online classes on weekdays and practical sessions on weekends"
                }
              </li>
              <li data-reveal="" data-i="2"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontFamily: "var(--font-secondary), sans-serif",
                  fontSize: "17px",
                  lineHeight: "1.55",
                  color: "#E6EBF4",
                }}
              >
                <span
                  style={{
                    flexShrink: "0",
                    width: "28px",
                    height: "28px",
                    borderRadius: "4px",
                    border: "1.5px solid #F7C028",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F7C028"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: "0" }}
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {
                  "Willing to relocate to Bengaluru for the paid internship, if selected"
                }
              </li>
            </ul>
          </div>
          <div
            style={{
              flex: "1 1 460px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div data-reveal=""
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div
                className="tag"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "13px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8FBCFF",
                }}
              >
                <span style={{ color: "#F7C028" }}>{"06"}</span>
                <span
                  style={{
                    width: "36px",
                    height: "1.5px",
                    background: "#8FBCFF",
                  }}
                />
                {"FAQ"}
              </div>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "800",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Questions, "}
                <span style={{ color: "#A785FF" }}>{"answered."}</span>
              </h2>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <details data-reveal="" data-i="0" data-faq=""
                open
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "18px 22px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    color: "#FFFFFF",
                    minHeight: "28px",
                  }}
                >
                  {"Is the training really free?"}
                </summary>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "Yes. The 2-month training is 100% free for all selected participants."
                  }
                </p>
              </details>
              <details data-reveal="" data-i="1" data-faq=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "18px 22px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    color: "#FFFFFF",
                    minHeight: "28px",
                  }}
                >
                  {"Is the internship guaranteed?"}
                </summary>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "No. The paid internship is for students selected for the internship pathway, subject to programme selection, eligibility and current 3DPD internship terms."
                  }
                </p>
              </details>
              <details data-reveal="" data-i="2" data-faq=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "18px 22px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    color: "#FFFFFF",
                    minHeight: "28px",
                  }}
                >
                  {"Where are the weekend practicals held?"}
                </summary>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "Weekend practical sessions are held at the Saracon Campus, Auroville."
                  }
                </p>
              </details>
              <details data-reveal="" data-i="3" data-faq=""
                style={{
                  position: "relative",
                  border: "1px solid rgba(143,188,255,0.28)",
                  background: "rgba(18,42,107,0.35)",
                  borderRadius: "6px",
                  padding: "18px 22px",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    color: "#FFFFFF",
                    minHeight: "28px",
                  }}
                >
                  {"When does the programme start?"}
                </summary>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontFamily: "var(--font-secondary), sans-serif",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#C0CCE4",
                  }}
                >
                  {
                    "The next batch starts in January 2027. Opportunities are limited."
                  }
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section
        id="apply"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#07090F",
          padding: "96px 0",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "1100px",
            height: "700px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(107,44,224,0.4) 0%, rgba(61,139,255,0.12) 45%, rgba(7,9,15,0) 70%)",
          }}
        />
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            position: "relative",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "48px",
          }}
        >
          <div data-reveal="" data-float="slow" style={{ flex: "1 1 360px", minWidth: "0", maxWidth: "460px" }}>
            <svg
              role="img"
              aria-label="Exploded isometric view of a device with labelled layers"
              viewBox="230 95 760 500"
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              <defs>
                <linearGradient id="disp" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#6B2CE0" />
                  <stop offset="1" stopColor="#3D8BFF" />
                </linearGradient>
              </defs>
              <line
                x1="418.0"
                y1="115.0"
                x2="418.0"
                y2="355.0"
                stroke="#8FBCFF"
                strokeOpacity="0.28"
                strokeDasharray="4 5"
              />
              <line
                x1="660.5"
                y1="255.0"
                x2="660.5"
                y2="495.0"
                stroke="#8FBCFF"
                strokeOpacity="0.28"
                strokeDasharray="4 5"
              />
              <line
                x1="522.0"
                y1="335.0"
                x2="522.0"
                y2="575.0"
                stroke="#8FBCFF"
                strokeOpacity="0.28"
                strokeDasharray="4 5"
              />
              <line
                x1="279.5"
                y1="195.0"
                x2="279.5"
                y2="435.0"
                stroke="#8FBCFF"
                strokeOpacity="0.28"
                strokeDasharray="4 5"
              />
              <path
                d="M279.5 425.0 L522.0 565.0 L522.0 575.0 L279.5 435.0 Z"
                fill="#0B1230"
                stroke="#8FBCFF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M660.5 485.0 L522.0 565.0 L522.0 575.0 L660.5 495.0 Z"
                fill="#0B1230"
                stroke="#8FBCFF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M418.0 345.0 L660.5 485.0 L522.0 565.0 L279.5 425.0 Z"
                fill="rgba(61,139,255,0.10)"
                stroke="#8FBCFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <ellipse
                cx="423.2"
                cy="388.0"
                rx="26"
                ry="15.1"
                fill="#0B1230"
                stroke="#C8ADFF"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <ellipse
                cx="423.2"
                cy="388.0"
                rx="16"
                ry="9.3"
                fill="#0B1230"
                stroke="#C8ADFF"
                strokeOpacity="1"
                strokeWidth="1.5"
              />
              <path
                d="M418.0 297.0 L646.7 429.0 L522.0 501.0 L293.3 369.0 Z"
                fill="rgba(61,139,255,0.14)"
                stroke="#8FBCFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M418.0 309.0 L539.3 379.0 L435.4 439.0 L314.1 369.0 Z"
                fill="rgba(247,192,40,0.16)"
                stroke="#F7C028"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M556.6 399.0 L591.2 419.0 L565.3 434.0 L530.6 414.0 Z"
                fill="rgba(143,188,255,0.35)"
                stroke="#CFE0FF"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M504.6 429.0 L527.2 442.0 L509.8 452.0 L487.3 439.0 Z"
                fill="rgba(143,188,255,0.35)"
                stroke="#CFE0FF"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M587.8 427.0 L606.8 438.0 L587.8 449.0 L568.7 438.0 Z"
                fill="rgba(143,188,255,0.35)"
                stroke="#CFE0FF"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M544.5 452.0 L563.5 463.0 L534.1 480.0 L515.0 469.0 Z"
                fill="rgba(143,188,255,0.35)"
                stroke="#CFE0FF"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M279.5 311.0 L522.0 451.0 L522.0 459.0 L279.5 319.0 Z"
                fill="#0B1230"
                stroke="#CFE0FF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M660.5 371.0 L522.0 451.0 L522.0 459.0 L660.5 379.0 Z"
                fill="#0B1230"
                stroke="#CFE0FF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M418.0 231.0 L660.5 371.0 L522.0 451.0 L279.5 311.0 Z"
                fill="rgba(255,255,255,0.03)"
                stroke="#CFE0FF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M418.0 245.0 L636.3 371.0 L522.0 437.0 L303.7 311.0 Z"
                fill="#0E1124"
                stroke="#CFE0FF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M418.0 173.0 L660.5 313.0 L522.0 393.0 L279.5 253.0 Z"
                fill="url(#disp)"
                stroke="#C8ADFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <line
                x1="457.9"
                y1="196.0"
                x2="319.3"
                y2="276.0"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
              />
              <line
                x1="497.7"
                y1="219.0"
                x2="359.1"
                y2="299.0"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
              />
              <line
                x1="537.5"
                y1="242.0"
                x2="399.0"
                y2="322.0"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
              />
              <line
                x1="577.4"
                y1="265.0"
                x2="438.8"
                y2="345.0"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
              />
              <line
                x1="617.2"
                y1="288.0"
                x2="478.7"
                y2="368.0"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
              />
              <path
                d="M418.0 115.0 L660.5 255.0 L522.0 335.0 L279.5 195.0 Z"
                fill="rgba(207,224,255,0.08)"
                stroke="#E6F0FF"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M426.7 130.0 L487.3 165.0 M426.7 130.0 L383.4 155.0"
                stroke="#FFFFFF"
                strokeOpacity="0.5"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="660.5" cy="255.0" r="4" fill="#E6F0FF" />
              <line
                x1="660.5"
                y1="255.0"
                x2="800"
                y2="255.0"
                stroke="#E6F0FF"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="812"
                y="260.0"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
                fill="#E6F0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"COVER GLASS"}
              </text>
              <circle cx="660.5" cy="313.0" r="4" fill="#C8ADFF" />
              <line
                x1="660.5"
                y1="313.0"
                x2="800"
                y2="313.0"
                stroke="#C8ADFF"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="812"
                y="318.0"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
                fill="#C8ADFF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"DISPLAY"}
              </text>
              <circle cx="660.5" cy="371.0" r="4" fill="#CFE0FF" />
              <line
                x1="660.5"
                y1="371.0"
                x2="800"
                y2="371.0"
                stroke="#CFE0FF"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="812"
                y="376.0"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
                fill="#CFE0FF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"FRAME"}
              </text>
              <circle cx="660.5" cy="429.0" r="4" fill="#F7C028" />
              <line
                x1="660.5"
                y1="429.0"
                x2="800"
                y2="429.0"
                stroke="#F7C028"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="812"
                y="434.0"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
                fill="#F7C028"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"PCB + BATTERY"}
              </text>
              <circle cx="660.5" cy="485.0" r="4" fill="#8FBCFF" />
              <line
                x1="660.5"
                y1="485.0"
                x2="800"
                y2="485.0"
                stroke="#8FBCFF"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="812"
                y="490.0"
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
                fill="#8FBCFF"
                style={{ fontFamily: "var(--font-primary), sans-serif" }}
              >
                {"BACK COVER"}
              </text>
            </svg>
          </div>
          <div data-reveal="" data-i="1"
            style={{
              flex: "1 1 480px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              className="tag"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "700",
                fontSize: "13px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#F7C028",
              }}
            >
              <span style={{ color: "#F7C028" }}>{"APPLY"}</span>
              <span
                style={{
                  width: "36px",
                  height: "1.5px",
                  background: "#F7C028",
                }}
              />
              {"January 2027 · Limited opportunities"}
            </div>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-primary), system-ui, sans-serif",
                fontWeight: "900",
                fontSize: "clamp(32px, 4.4vw, 54px)",
                lineHeight: "1.02",
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              {"READY TO TAKE YOUR FIRST STEP INTO "}
              <span style={{ color: "#A785FF" }}>{"3D PRODUCT DESIGN?"}</span>
            </h2>
            <p
              style={{
                margin: "0",
                fontFamily: "var(--font-secondary), sans-serif",
                fontSize: "18px",
                lineHeight: "1.55",
                color: "#C0CCE4",
              }}
            >
              {
                "2 months of free training + a paid internship pathway* with 3DPD, Bengaluru."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <a data-btn=""
                href="https://docs.google.com/forms/d/e/1FAIpQLScvuS73HQm3prhdjtvcguCEV1R7rN_PJFMXetKD0bM7gwounw/viewform"
                target="_blank"
                rel="noopener"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "54px",
                  padding: "0 28px",
                  borderRadius: "9999px",
                  background: "#6B2CE0",
                  color: "#FFFFFF",
                  border: "2px solid transparent",
                  fontFamily: "var(--font-primary), system-ui, sans-serif",
                  fontWeight: "700",
                  fontSize: "16px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxSizing: "border-box",
                }}
              >
                {"Apply Now"}
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F7C028"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: "0" }}
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div data-qr=""
                  style={{
                    width: "112px",
                    height: "112px",
                    boxSizing: "border-box",
                    padding: "9px",
                    borderRadius: "14px",
                    background: "#FFFFFF",
                  }}
                >
                  <img
                    src="/3d/apply-qr.png"
                    alt="QR code to apply for the 3D Product Design programme"
                    style={{ width: "100%", height: "100%", display: "block" }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-primary), system-ui, sans-serif",
                    fontWeight: "700",
                    fontSize: "12px",
                    letterSpacing: "0.16em",
                    color: "#C0CCE4",
                  }}
                >
                  {"SCAN"}
                  <br />
                  {"TO APPLY"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            boxSizing: "border-box",
            position: "relative",
            paddingTop: "48px",
            fontFamily: "var(--font-secondary), sans-serif",
            fontSize: "14px",
            color: "#C0CCE4",
          }}
        >
          {
            "*Internship is subject to programme selection, eligibility and current 3DPD internship terms."
          }
        </div>
      </section>
    </div>
  );
}
