export default function Header({ app }) {
  return (
    <header className="header">
      <div className="logo">🧦</div>
      <div>
        <h1>{app.name}</h1>
        <p>{app.tagline}</p>
      </div>
    </header>
  );
}