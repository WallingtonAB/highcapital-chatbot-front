import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="page-container center-text">
      <h2 className="title">Bem-vindo ao Chatbot HighCapital</h2>
      <p className="subtitle">Escolha uma opção para continuar:</p>
      <div className="button-group">
        <button className="button" onClick={() => navigate("/bots")}>Escolher Bot</button>
        <button className="button secondary" onClick={() => navigate("/cadastrar")}>Cadastrar Novo Bot</button>
      </div>
    </div>
  );
}