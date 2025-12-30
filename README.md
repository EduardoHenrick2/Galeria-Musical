# 🎵 Tela de Cadastro de Usuários

Este projeto implementa uma interface de cadastro de usuários com design customizado. O layout combina a estrutura do Bootstrap 5 com uma **estilização visual exclusiva feita em CSS puro**, garantindo uma identidade única. O sistema é integrado a uma API REST simulada (JSON Server).

## 🚀 Funcionalidades

- **Design Híbrido:** Estrutura responsiva via Bootstrap, mas com identidade visual (cores, cards, sombras) feita inteiramente em CSS nativo.
- **Validação Visual:** Feedback imediato sobre a força da senha (fraca/segura).
- **Validação de Negócio:** Verifica duplicidade de Login e E-mail antes de salvar.
- **Feedback de UX:** Indicadores de carregamento (spinners) e mensagens de erro/sucesso animadas.
- **Persistência de Estado (Fix):** Sistema inteligente via `sessionStorage` que mantém a mensagem de sucesso visível mesmo se o servidor de desenvolvimento (Live Server) recarregar a página automaticamente.

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3 Puro** (Estilização principal em `assets/css/login.css`)
- **JavaScript (ES6+)**
- **Bootstrap 5** (Utilizado apenas para Grid System e classes utilitárias)
- **Bootstrap Icons**
- **JSON Server** (Backend simulado)

## 📂 Estrutura de Arquivos Necessária

Para o funcionamento correto da estilização e lógica, mantenha esta estrutura:

```text
/projeto
│
├── cadastro.html       # Este arquivo
├── login.html          # Página de destino após cadastro
├── db.json             # Banco de dados do JSON Server
│
└── assets
    ├── css
    │   └── login.css   # 🎨 CSS Principal (Estilização do Card e Inputs)
    └── scripts
        └── app.js      # Lógica de conexão com a API