import Card from "./Card";

export default function ListaCards({ pessoas }) {
  if (pessoas.length === 0) {
    return (
      <div className="lista-vazia">
        <p>Nenhuma pessoa cadastrada ainda.</p>
      </div>
    );
  }

  return (
    <div className="lista-cards">
      {pessoas.map((pessoa, index) => (
        <Card key={index} pessoa={pessoa} />
      ))}
    </div>
  );
}
