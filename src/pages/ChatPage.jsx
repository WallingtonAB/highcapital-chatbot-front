import { useLocation } from "react-router-dom";
import ChatBox from "../components/ChatBox";

export default function ChatPage() {
  const location = useLocation();
  const { bot } = location.state || {};

  if (!bot) return <p className="page-container">Bot não selecionado.</p>;

  return (
    <div className="page-container">
      <h2 className="title">Conversando com: {bot.nome}</h2>
      <ChatBox bot={bot} />
    </div>
  );
}