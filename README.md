# 💱 Conversor de Moedas

Projeto fullstack desenvolvido com **React**, **Node.js** e **Express**, utilizando um **banco de dados local SQLite** para armazenar taxas de câmbio. O sistema realiza conversões de moedas de forma inteligente: caso a taxa não esteja cadastrada no banco, ele consulta uma API externa, armazena o resultado e realiza a conversão.

---

## 🚀 Tecnologias Utilizadas

- **Frontend**: React.js
- **Backend**: Node.js + Express
- **Banco de Dados**: SQLite (`better-sqlite3`)
- **API Externa**: (Exchange Rate)
- **Outras ferramentas**: CORS, Fetch API

---

## ⚙️ Como funciona

1. O usuário informa a moeda de origem, destino e o valor.
2. O sistema verifica se a taxa está no banco:
   - ✅ **Se existir**: usa a taxa armazenada.
   - 🌐 **Se não existir**: consulta a API externa, salva no banco e realiza a conversão.
3. Retorna o valor convertido em tempo real.

---

## 🖥️ Como rodar o projeto localmente

### 📦 Backend (Node.js + SQLite)

```bash
# Vá para a pasta do backend
cd backend

# Instale as dependências
npm install

# Inicie o servidor
node server.js
```

> O backend estará rodando em: http://localhost:3000

---

### 🌐 Frontend (React)

```bash
# Vá para a pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o projeto React
npm start
```

> O frontend abrirá em http://localhost:3001 (ou http://localhost:3000 se estiver livre)

---

## 🔧 Configuração recomendada

No `package.json` do frontend, adicione o campo abaixo para evitar problemas de CORS:

```json
"proxy": "http://localhost:3000"
```

---

## 📂 Estrutura do Projeto

```
conversorReact/
│
├── backend/
│   ├── server.js
│   ├── cambio.db
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   └── ConversorDeMoedas.jsx
│   ├── public/
│   └── package.json
```

---

## ✅ Funcionalidades

- Conversão de moedas em tempo real
- Armazenamento local de taxas de câmbio
- Integração com API externa
- Interface responsiva e intuitiva

---

## 🧠 Autor

Desenvolvido por **Marcos Victor**  
📘 [LinkedIn](https://www.linkedin.com/in/marcos-victor-alves-farias-6aa328218/)  
💻 [GitHub](https://github.com/markinifsp)

---

## 📌 Licença

Este projeto está sob a licença MIT.  
Sinta-se livre para usar, modificar e compartilhar!
