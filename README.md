# FlowCRM — Backend

Backend Node.js para o CRM com integração WhatsApp e Instagram.

## Stack

- **Express** — servidor HTTP + REST API
- **MongoDB + Mongoose** — banco de dados
- **Socket.io** — mensagens em tempo real para o frontend
- **Evolution API** — integração WhatsApp (open-source, recomendado para Brasil)
- **Meta Graph API** — integração Instagram DM

---

## Instalação rápida

```bash
# 1. Instalar dependências
npm install

# 2. Copiar e preencher variáveis de ambiente
cp .env.example .env

# 3. Iniciar em desenvolvimento
npm run dev

# 4. Iniciar em produção
npm start
```

---

## Configurar WhatsApp (Evolution API)

1. Instale a Evolution API: https://doc.evolution-api.com/v1/pt/get-started/introduction
   - Opção fácil: deploy gratuito no Railway com um clique
2. Crie uma instância e copie a API Key
3. Preencha no `.env`:
   - `EVOLUTION_API_URL`
   - `EVOLUTION_API_KEY`
   - `EVOLUTION_INSTANCE_NAME`
4. Na Evolution API, configure o Webhook:
   - URL: `https://seudominio.com/webhooks/whatsapp`
   - Eventos: `messages.upsert`

---

## Configurar Instagram (Meta for Developers)

1. Acesse https://developers.facebook.com e crie um App (tipo: Business)
2. Adicione o produto **Messenger**
3. Conecte sua Página do Facebook à conta do Instagram
4. Gere um `access_token` de longa duração (60 dias ou permanente via Business Manager)
5. Configure o Webhook:
   - URL: `https://seudominio.com/webhooks/instagram`
   - Verify Token: qualquer string (coloque no `.env` como `META_VERIFY_TOKEN`)
   - Assinar campo: `messages`

---

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/contacts` | Listar contatos |
| POST | `/api/contacts` | Criar contato |
| PATCH | `/api/contacts/:id` | Atualizar contato |
| GET | `/api/messages/:contactId` | Histórico de mensagens |
| POST | `/api/messages/send` | Enviar mensagem |
| GET | `/api/pipeline` | Contatos por estágio |
| PATCH | `/api/pipeline/:id/stage` | Mover card no kanban |
| POST | `/webhooks/whatsapp` | Recebe mensagens WA |
| GET/POST | `/webhooks/instagram` | Verifica/recebe msgs IG |

---

## Hospedagem recomendada

| Serviço | Gratuito | Link |
|---------|----------|------|
| Railway | Sim (starter) | railway.app |
| Render | Sim | render.com |
| Fly.io | Sim | fly.io |

> **Importante:** O webhook precisa de HTTPS. Use ngrok (`npx ngrok http 3000`) para testes locais.
