# 🤝 Cola no Benefício — Deploy Guide

## Estrutura do projeto

```
cola-no-beneficio/
├── public/
│   ├── index.html        ← Site principal (participantes)
│   └── admin.html        ← Painel admin
├── netlify/
│   └── functions/
│       ├── sheets.js     ← Backend (Google Sheets API)
│       └── package.json  ← Dependências
├── netlify.toml          ← Config do Netlify
└── README.md
```

---

## Deploy no Netlify

### 1. Suba o projeto pro GitHub

```bash
git init
git add .
git commit -m "Cola no Benefício - launch"
git remote add origin https://github.com/SEU_USUARIO/cola-no-beneficio.git
git push -u origin main
```

### 2. Conecte ao Netlify

1. Acesse **app.netlify.com**
2. Clique em **Add new site → Import an existing project**
3. Selecione **GitHub** e escolha o repositório
4. Confirme as configurações:
   - **Build command:** *(deixe vazio)*
   - **Publish directory:** `public`
5. Clique em **Deploy site**

### 3. Configure as variáveis de ambiente

No painel do Netlify: **Site settings → Environment variables → Add variable**

Adicione:

| Variável | Valor |
|---|---|
| `ADMIN_PASSWORD` | Uma senha forte de sua escolha |
| `GOOGLE_PRIVATE_KEY` | Cole a private_key do JSON (com as aspas e \n) |

> ⚠️ O GOOGLE_PRIVATE_KEY precisa incluir `-----BEGIN PRIVATE KEY-----` e `-----END PRIVATE KEY-----`

### 4. Faça um novo deploy

Após adicionar as variáveis: **Deploys → Trigger deploy → Deploy site**

---

## Acessos

- **Site dos participantes:** `https://SEU-SITE.netlify.app`
- **Painel admin:** `https://SEU-SITE.netlify.app/admin.html`
- **Senha admin:** a que você definiu em `ADMIN_PASSWORD`

---

## Como dar figurinhas bônus (admin)

1. Acesse `/admin.html`
2. Entre com a senha de admin
3. Na tabela, encontre o participante
4. Defina a quantidade de bônus (1–5)
5. Clique em **+** e informe o motivo

Motivos comuns:
- Compartilhou no GChat
- Deu depoimento em vídeo
- Indicou um colega que se cadastrou

---

## Planilha Google Sheets

Acesse diretamente em:
https://docs.google.com/spreadsheets/d/15n3RblnGqo9r-MQQBDw5I0Z_AfOXClP_ba8CsNDdNc0

- Aba `usuarios` — progresso de cada participante
- Aba `admin_log` — histórico de bônus dados

---

## ⚠️ Segurança

Após o deploy, gere uma nova chave no Google Cloud Console:
1. IAM e admin → Contas de serviço → cola-no-beneficio
2. Chaves → Excluir a chave atual → Adicionar nova chave
3. Atualize a variável `GOOGLE_PRIVATE_KEY` no Netlify
