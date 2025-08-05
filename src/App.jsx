import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BotListPage from "./pages/BotListPage";
import BotFormPage from "./pages/BotFormPage";
import ChatPage from "./pages/ChatPage";

function App() {
  return (
    <Router>
      <div>
        <h1>Chatbot HighCapital</h1>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/bots" element={<BotListPage />} />
          <Route path="/cadastrar" element={<BotFormPage />} />
          <Route path="/editar" element={<BotFormPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
