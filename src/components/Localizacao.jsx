import { useState, useEffect } from "react";

export default function Localizacao() {
  const [visivel, setVisivel] = useState(false);
  const [endereco, setEndereco] = useState(null);

  useEffect(() => {
    fetch("https://viacep.com.br/ws/95560000/json/")
      .then((res) => res.json())
      .then((data) => setEndereco(data));
  }, []);

  return (
    <div className="localizacao-wrapper">
      <button onClick={() => setVisivel(!visivel)}>Localização</button>

      {visivel && endereco && (
        <div>
          <p><strong>CEP:</strong> {endereco.cep}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>AV/Rua:</strong> {endereco.logradouro}</p>
        </div>
      )}
    </div>
  );
}
