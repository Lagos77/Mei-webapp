import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Misión Evangélica Internacional MEI
        Stockholm
      </p>
    </footer>
  );
}
