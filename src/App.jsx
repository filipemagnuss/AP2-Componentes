import { useState } from "react";
import Header from "./components/Header";
import Localizacao from "./components/Localizacao";
import Formulario from "./components/Formulario";
import ListaCards from "./components/ListaCards";
import "./App.css";

export default function App() {
  const [pessoas, setPessoas] = useState([]);

  const adicionarPessoa = (novaPessoa) => {
    setPessoas((prev) =>
      [...prev, novaPessoa].sort((a, b) => a.nome.localeCompare(b.nome))
    );
  };

  return (
    <div className="app">
      <Header name="Visitante" />
      <Localizacao />
      <div className="conteudo">
        <Formulario onCadastrar={adicionarPessoa} titulo="Cadastrar pessoa" />
        <ListaCards pessoas={pessoas} />
      </div>
    </div>
  );
}
