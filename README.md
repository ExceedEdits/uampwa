# Portal Universitário — PWA

**Acesse:** https://exceededits.github.io/uampwa/

Portal do estudante como Progressive Web App (PWA), instalável em Android e iOS diretamente pelo navegador, sem necessidade de loja de aplicativos.

## Funcionalidades

- **Início** — boas-vindas, estatísticas rápidas, próximas aulas e últimos avisos
- **Carteirinha** — carteirinha digital do estudante com QR Code e dados acadêmicos
- **Notas** — acompanhamento de notas por disciplina (N1, N2, média e situação)
- **Horários** — grade semanal de aulas por dia da semana
- **Avisos** — comunicados da universidade com filtro por categoria
- **Menu** — edição de perfil, troca de foto e dados pessoais (salvo localmente)

## Tecnologias

- HTML5 + CSS3 + JavaScript (vanilla)
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) via CDN
- Service Worker para funcionamento offline
- `localStorage` para persistência de dados do perfil

## Estrutura

```
UAMPWA/
├── index.html          # App completo (single-page)
├── manifest.json       # Configuração do PWA
├── service-worker.js   # Cache offline
├── css/
│   └── style.css       # Estilos customizados
├── js/
│   └── app.js          # Lógica, dados e navegação
└── icons/
    ├── avatar.jpg      # Foto do estudante
    ├── logo.png        # Logo da universidade (original)
    ├── icon-192.png    # Ícone do app (Android/iOS)
    └── icon-512.png    # Ícone do app (splash screen)
```

## Instalação no celular

O app está hospedado em [GitHub Pages](https://exceededits.github.io/uampwa/) e pode ser instalado diretamente:

**Android (Chrome)**
1. Acesse a URL do GitHub Pages no Chrome
2. Toque no banner "Instalar" ou no menu ⋮ → "Adicionar à tela inicial"

**iOS (Safari)**
1. Acesse a URL no Safari
2. Toque em Compartilhar → "Adicionar à Tela de Início"

## Desenvolvimento local

O service worker requer um servidor HTTP (não funciona via `file://`):

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

Acesse `http://localhost:8080` no navegador.

Durante o desenvolvimento, o service worker ignora o cache automaticamente em `localhost` — qualquer alteração salva aparece ao recarregar a página normalmente.

## Personalização

Para atualizar dados do estudante, acesse a aba **Menu** no app e edite diretamente. As informações ficam salvas no dispositivo via `localStorage`.

Para adicionar novos arquivos ao projeto, inclua o caminho no array `CACHE_ASSETS` em `service-worker.js` e incremente o `CACHE_NAME` (ex: `portal-uam-v2`).
