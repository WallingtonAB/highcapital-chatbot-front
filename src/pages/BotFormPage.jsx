import { useState, useEffect } from "react";
import { createBot, updateBot } from "../services/api";
import { useNavigate, useLocation } from "react-router-dom";

export default function BotFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const botToEdit = location.state?.bot;

  const [nome, setNome] = useState("");
  const [contexto, setContexto] = useState("");

  useEffect(() => {
    if (botToEdit) {
      setNome(botToEdit.nome);
      setContexto(botToEdit.contexto);
    }
  }, [botToEdit]);

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (botToEdit) {
      // Edição: envia id também
      await updateBot(botToEdit.id, { id: botToEdit.id, nome, contexto });
    } else {
      // Criação
      await createBot({ nome, contexto });
    }
    navigate("/");
  } catch (error) {
    alert("Erro ao salvar bot");
    console.error(error);
  }
};

  return (
    <div className="page-container">
      <h2 className="title">{botToEdit ? "Editar Bot" : "Cadastrar Bot"}</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          className="input"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do bot"
          required
        />
        <textarea
          className="input"
          value={contexto}
          onChange={(e) => setContexto(e.target.value)}
          placeholder="Contexto"
          required
        />
        <button className="button">Salvar</button>
      </form>
    </div>
  );
}
