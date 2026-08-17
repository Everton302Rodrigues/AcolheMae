# AcolheMãe - Assistente Pós-Parto

Assistente inteligente e humanizada para orientação e cuidados no pós-parto.

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js (v18+)
- npm ou yarn

### Passo a Passo

1. **Instalar as dependências:**
   ```bash
   npm install
   ```

2. **Configurar as Variáveis de Ambiente:**
   Crie ou edite o arquivo `.env` na raiz do projeto com a sua chave de API da Groq:
   ```env
   GROQ_API_KEY="sua_chave_groq_aqui"
   GROQ_MODEL="openai/gpt-oss-20b"
   APP_URL="http://localhost:3000"
   ```

3. **Iniciar o Servidor de Desenvolvimento:**
   ```bash
   npm run dev
   ```

   Acesse a aplicação no navegador em `http://localhost:3000`.

---

## 🛠️ Tecnologias Utilizadas
- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Motion
- **Backend**: Express.js
- **IA**: Groq API (`openai/gpt-oss-20b`, com fallbacks compatíveis)
- **Build Tool**: Vite
