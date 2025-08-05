const API_URL = "http://localhost:5005/api";

// Bots
export async function fetchBots() {
  const res = await fetch(`${API_URL}/Bot`);
  if (!res.ok) throw new Error("Erro ao buscar bots");
  return await res.json();
}

export async function createBot(bot) {
  const res = await fetch(`${API_URL}/Bot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bot),
  });
  if (!res.ok) throw new Error("Erro ao criar bot");
  return await res.json();
}

export async function updateBot(id, bot) {
  const res = await fetch(`${API_URL}/Bot/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bot),
  });
  if (!res.ok) throw new Error("Erro ao atualizar bot");
  return await res.json();
}

export async function deleteBot(id) {
  const res = await fetch(`${API_URL}/Bot/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erro ao deletar bot");
  return;
}

// Mensagens
export async function enviarMensagem(botId, textoUsuario) {
  const res = await fetch(`${API_URL}/Mensagem`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: 0,
      textoUsuario,
      textoBot: "",
      dataHora: new Date().toISOString(),
      botId,
    }),
  });
  if (!res.ok) throw new Error("Erro ao enviar mensagem");
  return await res.json();
}

export async function fetchMensagensPorBot(botId) {
  const res = await fetch(`${API_URL}/Mensagem/bot/${botId}`);
  if (!res.ok) throw new Error("Erro ao buscar mensagens");
  return await res.json();
}

export async function updateMensagem(id, mensagem) {
  const res = await fetch(`${API_URL}/Mensagem/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(mensagem),
  });
  if (!res.ok) throw new Error("Erro ao atualizar mensagem");
  return await res.json();
}

export async function deleteMensagem(id) {
  const res = await fetch(`${API_URL}/Mensagem/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erro ao deletar mensagem");
  return;
}