# 🤖 HighCapital Chatbot

Este é um projeto de chatbot construído como parte de um desafio técnico para a empresa **HighCapital**. Ele é composto por um frontend em **React com Vite**, um backend em **C# com .NET 8 e Entity Framework**, e utiliza a **API Gemini (Google AI)** para gerar respostas automáticas inteligentes.

---

## 🧰 Tecnologias Utilizadas

### ⚙️ Backend
- C#
- .NET 8
- Entity Framework Core
- ASP.NET Core Web API
- SQL Server Express

### 💻 Frontend
- React
- Vite
- CSS customizado

### 🧠 Inteligência Artificial
- Google Gemini API

---

## 🗂️ Estrutura de Pastas

```
C:\Dev\High-Capital-Desafio
│
├── highcapital-chatbot-back   → Projeto backend em .NET 8 (API)
│   ├── Controllers             → BotController, MensagemController
│   ├── Models                  → Bot.cs, Mensagem.cs
│   ├── Data                    → AppDbContext.cs
│   └── appsettings.json       → Configuração da conexão e API Gemini
│
├── highcapital-chatbot-front  → Projeto frontend em React + Vite
│   ├── src
│   │   ├── pages               → BotListPage, BotFormPage, ChatPage, HomePage
│   │   ├── components          → ChatBox.jsx, etc.
│   │   └── services            → api.js
│   └── vite.config.js
│
└── icon.svg                   → Ícone do projeto
```

---

## 🚀 Como Rodar o Projeto

### ✅ Pré-requisitos

- Node.js + npm
- .NET 8 SDK
- SQL Server Express
- Chave da API do Gemini (Google AI)
- Visual Studio 2022 ou terminal com `dotnet`

---

### 1️⃣ Clonando os Repositórios

```bash
git clone https://github.com/WallingtonAB/HighCapital.Chatbot.Api.git
git clone https://github.com/WallingtonAB/highcapital-chatbot-front.git
```

---

### 2️⃣ Configurando o Backend

1. Acesse a pasta:


cd HighCapital.Chatbot.Api


2. No arquivo `appsettings.json`, configure a string de conexão com seu SQL Server Express e **sua chave da API Gemini**:


{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=ChatbotDB;Trusted_Connection=True;"
  },
  "Gemini": {
    "ApiKey": "SUA_CHAVE_DO_GEMINI_AQUI"
  }
}


3. Rode os comandos:


dotnet restore
dotnet ef database update
dotnet run


> A API estará disponível em: `http://localhost:5005`

---

### 3️⃣ Configurando o Frontend

1. Acesse a pasta:


cd highcapital-chatbot-front


2. Instale as dependências:


npm install


3. Inicie o projeto:


npm run dev


> O frontend estará disponível em: `http://localhost:5173`

---

## 📋 Funcionalidades

- ✅ Criar bots
- ✅ Editar bots
- ✅ Excluir bots
- ✅ Enviar mensagens e receber respostas da IA Gemini
- ✅ Interface clara e moderna , exclusão de mensagens e historico apenas pelo swagger

---

## 📚 Recursos de Aprendizado

Durante o desenvolvimento, foram utilizados os seguintes materiais de apoio:

- [Documentação oficial do React e Vite](https://vitejs.dev/)
- [Documentação do ASP.NET Core](https://learn.microsoft.com/aspnet/core)
- [Documentação do EF Core](https://learn.microsoft.com/ef/core)
- Cursos da [DIO (Digital Innovation One)](https://www.dio.me/)
- Fóruns como [Stack Overflow](https://stackoverflow.com/)
- **ChatGPT** para conseguir aprender e relembrar o que eu sabia em menos de 1 semana

---

## 📝 Observações

- Certifique-se de ter o banco de dados rodando localmente (`SQL Server Express`)
- A chave da API Gemini **é obrigatória** para o funcionamento do chatbot
- Toda comunicação entre o front e o back ocorre via REST API (`/api/Bot`, `/api/Mensagem`)



## 🛡️ Licença

Este projeto foi desenvolvido para fins de estudo e aprendizado.

---
