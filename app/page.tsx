// Updated UI with inline styles (no globals.css)
import Image from "next/image";
import Link from "next/link";
import { Download, Globe, Smartphone, CheckCircle, Star } from "lucide-react";

export default function Home() {
  const ANDROID_LINK = "https://drive.google.com/file/d/12041CqvbHdiHShaBGdvryu3h7hghBUAB/view?usp=sharing"; 
  const WEB_LINK = "https://culawarna.vercel.app";

  return (
    <main
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: "sans-serif",
      }}
    >
      {/* Background */}
      <div style={{ position: "fixed", inset: 0, zIndex: -1 }}>
        <Image
          src="/images/bg.png"
          alt="Background Pantai"
          fill
          sizes="100vw"
          unoptimized
          style={{ objectFit: "cover" }}
          quality={100}
          priority
        />
        <div
          style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)" }}
        />
      </div>

      {/* Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1280px",
          padding: "60px 20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "200px",
              height: "200px",
              position: "relative",
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <Image
              src="/images/mascot.png"
              alt="Si Cula"
              fill
              style={{ objectFit: "contain", filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))" }}
            />
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ width: "280px", height: "100px", position: "relative", margin: "0 auto" }}>
              <Image
                src="/images/title.png"
                alt="Culawarna Logo"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.9)",
                padding: "10px 20px",
                borderRadius: "16px",
                border: "2px solid #ff9d3c",
                marginTop: "10px",
              }}
            >
              <p style={{ fontWeight: 700, color: "#4A2A00", fontSize: "18px" }}>
                Jelajahi Sosiologi & Budaya Banten! 🦏
              </p>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "25px",
            width: "100%",
            marginTop: "50px",
          }}
        >
          {/* Android */}
          <div
            style={{
              background: "rgba(255,255,255,0.85)",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              backdropFilter: "blur(6px)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ background: "#d9f7da", padding: "15px", borderRadius: "14px", display: "inline-block" }}>
              <Smartphone size={42} color="#22a046" />
            </div>

            <h2 style={{ fontSize: "30px", color: "#4A2A00", fontWeight: 800, marginTop: "10px" }}>
              Android App
            </h2>

            <ul style={{ marginTop: "20px", textAlign: "left", listStyle: "none", paddingLeft: "20px" }}>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#22a046" /> Performa Lebih Lancar
              </li>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#22a046" /> Full Screen (Immersive)
              </li>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#22a046" /> Musik & SFX Stabil
              </li>
            </ul>

            <Link
              href={ANDROID_LINK}
              target="_blank"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                background: "linear-gradient(to bottom, #22c55e, #15803d)",
                color: "white",
                padding: "15px 0",
                borderRadius: "14px",
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "20px",
                textDecoration: "none",
              }}
            >
              <Download size={24} /> Download APK
            </Link>
          </div>

          {/* Web */}
          <div
            style={{
              background: "rgba(255,255,255,0.85)",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              backdropFilter: "blur(6px)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ background: "#d7e6ff", padding: "15px", borderRadius: "14px", display: "inline-block" }}>
              <Globe size={42} color="#2563eb" />
            </div>

            <h2 style={{ fontSize: "30px", color: "#4A2A00", fontWeight: 800, marginTop: "10px" }}>
              Web Browser
            </h2>

            <ul style={{ marginTop: "20px", textAlign: "left", listStyle: "none", paddingLeft: "20px" }}>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#2563eb" /> Tanpa Install
              </li>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#2563eb" /> Akses di Mana Saja
              </li>
              <li style={{ marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={18} color="#2563eb" /> Hemat Penyimpanan
              </li>
            </ul>

            <Link
              href={WEB_LINK}
              target="_blank"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                background: "linear-gradient(to bottom, #3b82f6, #1e40af)",
                color: "white",
                padding: "15px 0",
                borderRadius: "14px",
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "20px",
                textDecoration: "none",
              }}
            >
              <Globe size={24} /> Main Sekarang
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: "60px", color: "white", textAlign: "center", fontSize: "14px" }}>
          © {new Date().getFullYear()} Tim Pengembang Culawarna
        </footer>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </main>
  );
}
