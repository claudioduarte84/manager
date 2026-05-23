# TeamPulse CRM — v3.1
**Next.js · MongoDB Atlas · Vercel**

---

## 🗂 Estrutura do Projeto

```
teampulse-next/
├── app/
│   └── index.html              ← Frontend completo (HTML/CSS/JS)
├── lib/
│   └── mongodb.js              ← Connection pool MongoDB
├── pages/
│   ├── index.js                ← Serve o frontend (SSR)
│   └── api/
│       ├── data.js             ← GET/POST dados
│       ├── backup.js           ← GET download backup
│       ├── restore.js          ← POST restaurar backup
│       ├── status.js           ← GET healthcheck
│       └── auth/
│           ├── login.js        ← POST autenticação
│           └── recovery.js     ← POST recuperação de senha (Resend)
├── .env.example                ← Template variáveis de ambiente
├── .gitignore
├── next.config.js
├── package.json
└── README.md
```

---

## 📋 Funcionalidades

### 🔐 Login e Usuários
- Tela de login com usuário/senha
- Usuário inicial: **admin / admin**
- Recuperação de senha por e-mail (via Resend)
- Gerenciamento de usuários em Configurações

### 🏠 Dashboard
- Indicadores de performance
- Tabela com ordenação clicável
- Gráfico de média PDI por time
- Links diretos para colaboradores e times

### 📋 Acompanhamento
- Pontos de atenção em aberto de todas as reuniões
- Semáforo: 🔴 Vencido · 🟡 Vence em 7 dias · 🟢 Dentro do prazo
- Resolver ponto diretamente pela tela

### 🗂 Demandas (Kanban)
- Cards com título, resumo e histórico
- Cores: 🟢 Em Andamento · 🟡 Em Atenção · 🔵 Concluído
- Ordenação automática por cor
- Histórico com data por demanda
- Datas de início e previsão

### 👥 Colaboradores
- Cadastro completo com dias presencial/home
- PDIs atribuídos com nota atual
- Histórico 1×1 com data de realização

### 🏢 Cadastro de Times
- Times com função e área cliente
- Editar e excluir

### 📅 Reuniões de Time
- Histórico de reuniões por time
- Pontos de atenção com data limite
- Marcar ponto como resolvido

### 🎯 PDI
- Planos com subgrupo, peso e período

### ⚙️ Configurações
- 6 temas de cores
- Gerenciamento de usuários
- Backup/Restauração JSON

---

## 1️⃣  MongoDB Atlas

1. Acesse **https://mongodb.com/cloud/atlas** → cluster gratuito M0
2. Em **Database Access** → usuário com role `readWriteAnyDatabase`
3. Em **Network Access** → `0.0.0.0/0`
4. Copie a connection string: `mongodb+srv://user:pass@cluster.mongodb.net/teampulse?...`

---

## 2️⃣  Resend (e-mail de recuperação de senha)

1. Crie conta gratuita em **https://resend.com** (100 e-mails/dia grátis)
2. Dashboard → **API Keys** → Create API Key
3. Copie a chave: `re_xxxxxxxxxxxx`
4. Adicione como `RESEND_API_KEY` nas variáveis de ambiente

> **Nota:** sem o Resend, o login e todos os cadastros funcionam normalmente.
> Apenas o link "Esqueci minha senha" ficará indisponível.

---

## 3️⃣  Desenvolvimento Local

```bash
# 1. Instalar dependências
npm install

# 2. Criar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com MONGODB_URI e RESEND_API_KEY

# 3. Iniciar
npm run dev
# Acesse: http://localhost:3000
```

---

## 4️⃣  Deploy no Vercel

1. Suba para um repositório **GitHub**
2. **vercel.com** → Add New Project → importe o repositório
3. **Framework Preset:** `Next.js`
4. **Environment Variables:**
   - `MONGODB_URI` = connection string do Atlas
   - `RESEND_API_KEY` = chave do Resend (opcional)
5. **Deploy**

---

## 5️⃣  Rotas da API

| Método | Rota                  | Descrição                    |
|--------|-----------------------|------------------------------|
| GET    | `/api/data`           | Lê todos os dados            |
| POST   | `/api/data`           | Salva todos os dados         |
| GET    | `/api/backup`         | Download do JSON             |
| POST   | `/api/restore`        | Restaura a partir de JSON    |
| GET    | `/api/status`         | Healthcheck                  |
| POST   | `/api/auth/login`     | Autenticação                 |
| POST   | `/api/auth/recovery`  | Envia senha por e-mail       |

---

## 6️⃣  Estrutura dos Dados (MongoDB)

```json
{
  "_id": "main",
  "colaboradores": [...],
  "times": [...],
  "pdis": [...],
  "users": [{"id":"...", "username":"admin", "password":"admin"}],
  "reunioes": [{"id":"...", "timeId":"...", "titulo":"...", "data":"2025-01-01", "historico":"...", "pontos":[...]}],
  "cards": [{"id":"...", "titulo":"...", "resumo":"...", "cor":"verde", "dataInicio":"...", "dataFim":"...", "historico":[...]}],
  "_updatedAt": "..."
}
```

---

## ❓ Problemas Frequentes

| Problema | Solução |
|---|---|
| Tela de login em loop | Verifique `MONGODB_URI` no Vercel |
| "Erro ao conectar" | IP `0.0.0.0/0` no Atlas Network Access |
| E-mail não chega | Verifique `RESEND_API_KEY` e spam |
| Dados não aparecem | Limpe o localStorage (`F12 → Application → Clear`) |
