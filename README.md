# 🎵 Galeria Sonora

A **Galeria Sonora** é uma plataforma web interativa desenvolvida para a exploração, gerenciamento e organização de artistas musicais. O projeto permite que os usuários descubram novos talentos, visualizem detalhes sobre suas obras e mantenham uma lista personalizada de favoritos, tudo em uma interface moderna e responsiva.

Este projeto foi desenvolvido como parte de um trabalho acadêmico para o curso de **Análise e Desenvolvimento de Sistemas**, com o objetivo de aplicar conceitos de desenvolvimento web front-end e integração com APIs simuladas.

---

## 🚀 Funcionalidades Principais

O sistema oferece uma experiência completa de gerenciamento de conteúdo musical:

| Funcionalidade | Descrição |
| :--- | :--- |
| **Autenticação de Usuários** | Sistema de login e cadastro para acesso restrito às funcionalidades da plataforma. |
| **Gestão de Artistas (CRUD)** | Permite visualizar, adicionar, editar e excluir artistas da base de dados. |
| **Busca Inteligente** | Filtro em tempo real para localizar artistas rapidamente pelo nome. |
| **Sistema de Favoritos** | Os usuários podem marcar seus artistas preferidos para acesso rápido em uma seção dedicada. |
| **Carrossel de Destaques** | Exibição dinâmica dos principais artistas na página inicial. |
| **Página de Detalhes** | Informações aprofundadas sobre cada artista, incluindo biografia, país de origem e lista de músicas com links diretos para o Spotify. |
| **Calendário de Eventos** | Integração com calendário para visualização de datas importantes e eventos musicais. |

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando tecnologias modernas de desenvolvimento web:

- **Front-end:**
  - [HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML) & [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS): Estrutura e estilização personalizada.
  - [JavaScript (ES6+)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript): Lógica de programação e manipulação do DOM.
  - [Bootstrap Icons](https://icons.getbootstrap.com/): Biblioteca de ícones vetoriais.
  - [FullCalendar](https://fullcalendar.io/): Biblioteca para exibição do calendário de eventos.

- **Back-end (Simulado):**
  - [JSON Server](https://github.com/typicode/json-server): Utilizado para simular uma API REST completa com persistência de dados em um arquivo JSON.

---

## 📦 Estrutura do Projeto

```text
/
├── db/
│   └── db.json           # Banco de dados mock (JSON Server)
├── public/
│   ├── assets/
│   │   ├── css/          # Arquivos de estilização
│   │   ├── scripts/      # Lógica JavaScript (app.js)
│   │   └── img/          # Ativos de imagem
│   ├── index.html        # Página principal
│   ├── login.html        # Tela de autenticação
│   ├── favoritos.html    # Galeria de favoritos
│   └── detalhes.html     # Informações detalhadas do artista
└── README.md             # Documentação do projeto
```

