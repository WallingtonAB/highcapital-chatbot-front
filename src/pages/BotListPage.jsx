import { useEffect, useState } from "react";
import { fetchBots, deleteBot } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function BotListPage() {
  const [bots, setBots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadBots();
  }, []);

  const loadBots = () => {
    fetchBots()
      .then(setBots)
      .catch(console.error);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Confirma exclusão deste bot?")) {
      try {
        await deleteBot(id);
        loadBots(); // recarregar lista após exclusão
      } catch (error) {
        alert("Erro ao deletar bot");
        console.error(error);
      }
    }
  };

  const handleEdit = (bot) => {
    // Navega para o form passando o bot para edição
    navigate("/editar", { state: { bot } });
  };

  return (
    <div className="page-container">
      <h2 className="title">Escolha um bot</h2>
      <ul className="bot-list">
        {bots.map((bot) => (
          <li key={bot.id} className="bot-item">
            <p className="bot-name">{bot.nome}</p>
            <button
              className="button"
              onClick={() => navigate("/chat", { state: { bot } })}
            >
              Selecionar
            </button>
            <button className="button secondary" onClick={() => handleEdit(bot)}>
              Editar
            </button>
            <button className="button danger" onClick={() => handleDelete(bot.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
      <button className="button secondary" onClick={() => navigate("/cadastrar")}>
        Cadastrar novo bot
      </button>
    </div>
  );
}
