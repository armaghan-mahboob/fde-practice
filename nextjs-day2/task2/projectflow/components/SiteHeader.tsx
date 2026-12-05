// components/SiteHeader.tsx
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header
      style={{
        padding: "1rem 2rem",
        backgroundColor: "#1f2937",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          ProjectFlow
        </Link>
      </div>

      {/* Added accessible nav label */}
      <nav aria-label="Main navigation">
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "1.5rem",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <Link href="/" style={{ color: "white", textDecoration: "none" }}>
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              style={{ color: "white", textDecoration: "none" }}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              style={{ color: "white", textDecoration: "none" }}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              style={{ color: "white", textDecoration: "none" }}
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
