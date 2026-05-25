export default function Header({ name }) {
  return (
    <header className="header">
<h1 className="header-title">Entrevero</h1>
      <p className="header-boas-vindas">Seja bem-vindo, <strong>{name}</strong></p>
    </header>
  );
}
