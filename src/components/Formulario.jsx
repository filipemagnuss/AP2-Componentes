import { useState } from "react";

const estadoInicial = {
  nome: "",
  telefone: "",
  egressoConvidado: "",
  pago: "",
  foto: "",
};

export default function Formulario({ onCadastrar, titulo }) {
  const [formData, setFormData] = useState(estadoInicial);
  const [erros, setErros] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErros((prev) => ({ ...prev, [name]: "" }));
  };

  const validar = () => {
    const novosErros = {};
    if (!formData.nome.trim()) novosErros.nome = "Nome é obrigatório";
    if (!formData.telefone.trim()) novosErros.telefone = "Telefone é obrigatório";
    if (!formData.egressoConvidado) novosErros.egressoConvidado = "Campo obrigatório";
    if (!formData.pago) novosErros.pago = "Campo obrigatório";
    if (!formData.foto.trim()) novosErros.foto = "URL da foto é obrigatória";
    return novosErros;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const novosErros = validar();
    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      return;
    }
    onCadastrar({ ...formData });
    setFormData(estadoInicial);
    setErros({});
  };

  return (
    <div className="formulario-card">
      <h2>{titulo}</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-grupo">
          <label>Nome</label>
          <input
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome completo"
            className={erros.nome ? "input erro" : "input"}
          />
          {erros.nome && <span className="erro-msg">{erros.nome}</span>}
        </div>

        <div className="form-grupo">
          <label>Telefone</label>
          <input
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="(00) 00000-0000"
            className={erros.telefone ? "input erro" : "input"}
          />
          {erros.telefone && <span className="erro-msg">{erros.telefone}</span>}
        </div>

        <div className="form-grupo">
          <label>Egresso/Convidado</label>
          <div className="radio-grupo">
            <label className="radio-label">
              <input
                type="radio"
                name="egressoConvidado"
                value="sim"
                checked={formData.egressoConvidado === "sim"}
                onChange={handleChange}
              />
              Sim
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="egressoConvidado"
                value="nao"
                checked={formData.egressoConvidado === "nao"}
                onChange={handleChange}
              />
              Não
            </label>
          </div>
          {erros.egressoConvidado && <span className="erro-msg">{erros.egressoConvidado}</span>}
        </div>

        <div className="form-grupo">
          <label>Pago</label>
          <div className="radio-grupo">
            <label className="radio-label">
              <input
                type="radio"
                name="pago"
                value="sim"
                checked={formData.pago === "sim"}
                onChange={handleChange}
              />
              Sim
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="pago"
                value="nao"
                checked={formData.pago === "nao"}
                onChange={handleChange}
              />
              Não
            </label>
          </div>
          {erros.pago && <span className="erro-msg">{erros.pago}</span>}
        </div>

        <div className="form-grupo">
          <label>Foto (URL)</label>
          <input
            name="foto"
            value={formData.foto}
            onChange={handleChange}
            placeholder="https://..."
            className={erros.foto ? "input erro" : "input"}
          />
          {erros.foto && <span className="erro-msg">{erros.foto}</span>}
        </div>

        <button type="submit" className="btn-cadastrar">Cadastrar</button>
      </form>
    </div>
  );
}
