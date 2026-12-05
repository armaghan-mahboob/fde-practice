// components/SiteFooter.tsx

export default function SiteFooter() {
  // Hardcode the year as a string to satisfy strict static prerendering.
  // Update this manually once a year.
  const currentYear = "2026"; // or "2024" depending on the current year in your system

  return (
    <footer
      style={{
        padding: "2rem",
        backgroundColor: "#f3f4f6",
        textAlign: "center",
        marginTop: "auto",
        borderTop: "1px solid #e5e7eb",
      }}
    >
      <p>&copy; {currentYear} ProjectFlow. All rights reserved.</p>
      <p
        style={{ fontSize: "0.875rem", color: "#6b7280", marginTop: "0.5rem" }}
      >
        Built for productivity.
      </p>
    </footer>
  );
}
