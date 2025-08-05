import { useState } from "react";
import { enviarMensagem } from "../services/api";

export default function ChatBox({ bot }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { from: "user", text: input }]);
    setInput("");

    try {
      const resposta = await enviarMensagem(bot.id, input);
      setMessages((prev) => [...prev, { from: "bot", text: resposta.textoBot }]);
    } catch (err) {
      setMessages((prev) => [...prev, { from: "bot", text: "Erro ao se comunicar." }]);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message-bubble ${
              msg.from === "user" ? "user-message" : "bot-message"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          className="chat-input-field"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Digite sua mensagem..."
        />
        <button className="chat-send-button" onClick={handleSend}>Enviar</button>
      </div>
    </div>
  );
}
