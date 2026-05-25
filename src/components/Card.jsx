export default function Card({ pessoa }) {
  const { nome, foto, egressoConvidado, pago } = pessoa;

  const tipoLabel = egressoConvidado === "sim" ? "Egresso/Convidado" : "Estudante";
  const statusLabel = pago === "sim" ? "Confirmado" : "Não confirmado";
  const statusClass = pago === "sim" ? "status confirmado" : "status nao-confirmado";

  return (
    <div className="card">
      <div className="card-foto-wrapper">
        <img src={foto} alt={nome} className="card-foto" onError={(e) => (e.target.src = "https://i.pravatar.cc/150")} />
      </div>
      <div className="card-info">
        <p className="card-nome">{nome}</p>
        <p className="card-tipo">{tipoLabel}</p>
        <span className={statusClass}>{statusLabel}</span>
      </div>
    </div>
  );
}
