const API_URL = 'http://localhost:3000/artistas';

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('artistas')) {

        iniciarIndex();
    } else if (document.getElementById('informacoes-geral')) {

        iniciarDetalhes();
    }
});



async function iniciarIndex() {

    await carregarArtistas();


    const form = document.getElementById('form-adicionar-artista');
    form.addEventListener('submit', criarArtista);
}


async function carregarArtistas() {
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('Falha ao carregar dados da API');
        const artistas = await resposta.json();


        renderizarArtistas(artistas, 'artistas');
        renderizarCarrossel(artistas.slice(0, 4)); 

    } catch (erro) {
        console.error("Erro ao carregar artistas:", erro);
        document.getElementById('artistas').innerHTML = "Erro ao carregar artistas.";
    }
}


async function criarArtista(evento) {
    evento.preventDefault();


    const nome = document.getElementById('form-nome').value;
    const imagem = document.getElementById('form-imagem').value;
    const paisOrigem = document.getElementById('form-pais').value;
    const descricao = document.getElementById('form-descricao').value;


    const novoArtista = {
        nome,
        imagem,
        paisOrigem,
        descricao,

        conteudo: "Novo artista adicionado via formulário.",
        musicas: []
    };

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(novoArtista),
        });

        if (!resposta.ok) throw new Error('Falha ao criar artista');

       
        evento.target.reset();


        await carregarArtistas();

        alert('Artista criado com sucesso!');
        

    } catch (erro) {
        console.error("Erro ao criar artista:", erro);
    }
}


async function atualizarArtista(id) {
 
    const novoNome = prompt("Digite o novo nome do artista:");
    const novaDescricao = prompt("Digite a nova descrição:");

    if (!novoNome || !novaDescricao) {
        alert("Atualização cancelada.");
        return;
    }

    const dadosAtualizados = {
        nome: novoNome,
        descricao: novaDescricao
        
    };

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH', 
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosAtualizados),
        });

        if (!resposta.ok) throw new Error('Falha ao atualizar artista');

        // Recarrega a lista
        await carregarArtistas();
        alert('Artista atualizado com sucesso!');

    } catch (erro) {
        console.error("Erro ao atualizar artista:", erro);
    }
}


async function deletarArtista(id) {
    if (!confirm(`Tem certeza que deseja excluir o artista com ID ${id}?`)) {
        return; 
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });

        if (!resposta.ok) throw new Error('Falha ao excluir artista');

       
        await carregarArtistas();
        alert('Artista excluído com sucesso!');

    } catch (erro) {
        console.error("Erro ao excluir artista:", erro);
    }
}



function renderizarArtistas(artistas, containerId) {
    const list = document.getElementById(containerId);
    if (!list) return;

    list.innerHTML = ''; 
    artistas.forEach(artista => {
        const cardContainer = document.createElement('div');
        cardContainer.className = 'card';
        cardContainer.dataset.id = artista.id;

       
        const descricaoCurta = artista.descricao ? artista.descricao.substring(0, 50) + '...' : '';

    
        const linkDetalhes = document.createElement('a');
        linkDetalhes.href = `detalhes.html?id=${artista.id}`;
        linkDetalhes.innerHTML = `
            <img src="${artista.imagem}" alt="${artista.nome}">
            <p>${artista.nome}</p>
            <div class="card-detalhes">
                <hr>
                <p class="card-descricao">${descricaoCurta}</p>
                <hr>
            </div>
        `;

     
        const divBotoes = document.createElement('div');
        divBotoes.className = 'card-botoes';

        // Botão de Favoritos
        const btnFavorito = document.createElement('button');
        btnFavorito.className = 'btn-favorito';
        btnFavorito.innerHTML = isFavorito(artista.id) ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
        if (isFavorito(artista.id)) {
            btnFavorito.classList.add('favoritado');
        }
        btnFavorito.onclick = async (e) => {
            e.preventDefault();
            const resultado = await toggleFavorito(artista.id);
            if (resultado && resultado.sucesso) {
              
                if (containerId === 'favoritos-container') {
                    await carregarFavoritos();
                }
            }
        };

        const btnAlterar = document.createElement('button');
        btnAlterar.textContent = 'Alterar';
        btnAlterar.className = 'btn-alterar';
        btnAlterar.onclick = (e) => {
            e.preventDefault();
            atualizarArtista(artista.id);
        };

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'btn-excluir';
        btnExcluir.onclick = (e) => {
            e.preventDefault();
            deletarArtista(artista.id);
        };

        divBotoes.appendChild(btnFavorito);
        divBotoes.appendChild(btnAlterar);
        divBotoes.appendChild(btnExcluir);

        cardContainer.appendChild(linkDetalhes);
        cardContainer.appendChild(divBotoes);
        list.appendChild(cardContainer);
    });
}

function renderizarCarrossel(artistasDestaque) {
    const carrosselContainer = document.querySelector('.carrossel-item');
    const navegacaoContainer = document.querySelector('.carrossel-navegacao');

    if (!carrosselContainer || !navegacaoContainer || artistasDestaque.length === 0) return;

    let carrosselHTML = '';
    let navegacaoHTML = '';

    artistasDestaque.forEach((artista, index) => {
        carrosselHTML += `
            <div class="carrossel-slide ${index === 0 ? 'ativo' : ''}">
                <div class="destaque-card">
                    <img src="${artista.imagem}" alt="${artista.nome}">
                    <div class="destaque-info">
                        <h3>${artista.nome}</h3>
                        <p>${artista.descricao}</p>
                        <p>País: ${artista.paisOrigem}</p>
                    </div>
                </div>
            </div>
        `;
        navegacaoHTML += `<span class="ponto ${index === 0 ? 'ativo' : ''}" data-slide="${index}"></span>`;
    });

    carrosselContainer.innerHTML = carrosselHTML;
    navegacaoContainer.innerHTML = navegacaoHTML;

    document.querySelector('.carrossel-btn.prev')?.remove();
    document.querySelector('.carrossel-btn.next')?.remove();

    carrosselContainer.insertAdjacentHTML('beforebegin', '<button class="carrossel-btn prev"><</button>');
    carrosselContainer.insertAdjacentHTML('afterend', '<button class="carrossel-btn next">></button>');

    const slides = document.querySelectorAll('.carrossel-slide');
    const pontos = document.querySelectorAll('.ponto');
    const prevBtn = document.querySelector('.carrossel-btn.prev');
    const nextBtn = document.querySelector('.carrossel-btn.next');
    let slideIndex = 0;

    function showSlide(index) {
        if (!slides[index] || !pontos[index]) return;
        slides.forEach(slide => slide.classList.remove('ativo'));
        pontos.forEach(ponto => ponto.classList.remove('ativo'));
        slides[index].classList.add('ativo');
        pontos[index].classList.add('ativo');
        slideIndex = index;
    }

    prevBtn.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        showSlide(slideIndex);
    });

    nextBtn.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    });

    pontos.forEach(ponto => {
        ponto.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.slide);
            showSlide(index);
        });
    });
}







async function iniciarDetalhes() {
    // Pega o ID da URL
    const params = new URLSearchParams(window.location.search);
    const artistaId = params.get('id'); 

    if (!artistaId) {
        document.getElementById('informacoes-geral').innerHTML = '<p>Artista não encontrado. ID inválido na URL.</p>';
        return;
    }

    
    try {
        const resposta = await fetch(`${API_URL}/${artistaId}`);
        if (!resposta.ok) throw new Error('Artista não encontrado na API');

        const artista = await resposta.json();

        
        renderizarDetalhes(artista);
        renderizarFotosAssociadas(artista);

    } catch (erro) {
        console.error("Erro ao carregar detalhes:", erro);
        document.getElementById('informacoes-geral').innerHTML = `<p>${erro.message}</p>`;
    }
}


function renderizarDetalhes(artista) {
    const informacoesGeralSection = document.getElementById('informacoes-geral');

    // Prepara a lista de músicas (se houver)
    const musica1 = artista.musicas && artista.musicas[0] ? `${artista.musicas[0].titulo} (${artista.musicas[0].ano})` : 'N/A';
    const musica2 = artista.musicas && artista.musicas[1] ? `${artista.musicas[1].titulo} (${artista.musicas[1].ano})` : 'N/A';
    const musica3 = artista.musicas && artista.musicas[2] ? `${artista.musicas[2].titulo} (${artista.musicas[2].ano})` : 'N/A';

    informacoesGeralSection.innerHTML = `
        <div class="informacoes-geral">
            <div class="info-imagem">
                <img src="${artista.imagem}" alt="${artista.nome}"> <!-- CORRIGIDO: Removido ../ -->
            </div>
            <div class="info-texto">
                <h3>${artista.nome}</h3>
                <ul class="info-lista">
                    <li><strong>País de Origem:</strong> ${artista.paisOrigem || 'N/A'}</li>
                    <li><strong>Descrição:</strong> ${artista.descricao || 'N/A'}</li>
                    <li><strong>Conteúdo Principal:</strong> ${artista.conteudo || 'N/A'}</li>
                    <li><strong>Música Destaque (1):</strong> ${musica1}</li>
                    <li><strong>Música Destaque (2):</strong> ${musica2}</li>
                    <li><strong>Música Destaque (3):</strong> ${musica3}</li>
                </ul>
            </div>
        </div>
    `;

}


function renderizarFotosAssociadas(artista) {
    const fotosAssociadasSection = document.getElementById('fotos-associadas');

    if (!artista.musicas || artista.musicas.length === 0) {
        fotosAssociadasSection.innerHTML = '<h2>Músicas Famosas</h2><p>Nenhuma música cadastrada.</p>';
        return;
    }

    const fotosHTML = artista.musicas.map(musica => `
        <div class="foto-item">
            <a href="${musica.link}" target="_blank" title="Ouvir ${musica.titulo}">
                <img src="${musica.ImagemMusic}" alt="Capa da Música ${musica.titulo}"> <!-- CORRIGIDO: Removido ../ -->
            </a>
            <p>${musica.titulo}</p>
        </div>
    `).join('');



    fotosAssociadasSection.innerHTML = `
        <h2>Músicas Famosas</h2>
        <div class="fotos-carrossel">
            ${fotosHTML}
        </div>
    `;
}


document.addEventListener('DOMContentLoaded', function () {
    // Define a URL base da sua API
    const jsonServerUrl = 'http://localhost:3000/eventos';

    const calendarElement = document.getElementById('calendar');
    const calendar = new FullCalendar.Calendar(calendarElement, {

        locale: 'pt-br', 
        initialView: 'dayGridMonth',


        events: jsonServerUrl,

        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },

    
        eventMouseEnter: function (info) {
            info.el.style.cursor = 'pointer'; 

          
            const description = info.event.extendedProps.description;
            if (description) {
               
                info.el.title = description;
            }
        },

        
        dateClick: function (info) {
            let title = prompt('Informe o título para o evento', 'Novo evento ...');
            if (title) {
               
                const newEvent = {
                    title: title,
                    start: info.dateStr, 
                    allDay: true,
                    description: "Adicione uma descrição...", 
                    color: "aqua" 
                };

                
                fetch(jsonServerUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newEvent),
                })
                    .then(response => response.json())
                    .then(savedEvent => {
                        
                        calendar.addEvent(savedEvent);
                        alert('Evento adicionado com sucesso.');
                    })
                    .catch(error => {
                        console.error('Erro ao adicionar evento:', error);
                        alert('Falha ao adicionar evento.');
                    });
            }
        },

       
        eventClick: function (info) {
           
            const title = info.event.title;
            
            const description = info.event.extendedProps.description;

         
            let message = `--- Detalhes do Evento ---\n\n`;
            message += `Título: ${title}\n`;
            message += `Descrição: ${description || 'Nenhuma.'}\n\n`; 

          
            let action = prompt(
                message + "O que deseja fazer?\n1 - Editar\n2 - Excluir\nOutro - Cancelar"
            );

           
            if (action === "1") {
                let novoTitulo = prompt("Novo título:", info.event.title);
                if (novoTitulo) {
                    const eventId = info.event.id;

                    
                    fetch(`${jsonServerUrl}/${eventId}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title: novoTitulo }), 
                    })
                        .then(response => {
                            if (response.ok) {
                               
                                info.event.setProp("title", novoTitulo);
                                alert("Evento atualizado!");
                            } else {
                                throw new Error('Falha ao atualizar no servidor.');
                            }
                        })
                        .catch(error => {
                            console.error('Erro ao atualizar evento:', error);
                            alert('Falha ao atualizar evento.');
                        });
                }

               
            } else if (action === "2") {
                if (confirm("Deseja realmente excluir este evento?")) {
                    const eventId = info.event.id;

                    
                    fetch(`${jsonServerUrl}/${eventId}`, {
                        method: 'DELETE',
                    })
                        .then(response => {
                            if (response.ok) {
                                
                                info.event.remove();
                                alert("Evento excluído!");
                            } else {
                                throw new Error('Falha ao excluir no servidor.');
                            }
                        })
                        .catch(error => {
                            console.error('Erro ao excluir evento:', error);
                            alert('Falha ao excluir evento.');
                        });
                }
            }
            
        } 
    });

    calendar.render();
});

const apiUrl = 'http://localhost:3000/usuarios';

let db_usuarios = [];
let usuarioCorrente = {};
const LOGIN_URL = 'index.html'; 


function initApp() {
    console.log("Iniciando App...");


    const usuarioJSON = sessionStorage.getItem('usuarioCorrente');
    if (usuarioJSON) {
        usuarioCorrente = JSON.parse(usuarioJSON);
    }


    return carregarUsuarios(); 
}

function carregarUsuarios() {
    return fetch(apiUrl)
        .then(response => {
            if (!response.ok) throw new Error("Erro ao buscar dados");
            return response.json();
        })
        .then(data => {
            db_usuarios = data;
            console.log("Banco de dados carregado com sucesso:", db_usuarios.length, "usuários.");
            return true;
        })
        .catch(error => {
            console.error("Erro ao carregar banco de dados. O JSON Server está rodando?", error);
            db_usuarios = [];
            return false;
        });
}



function loginUser(login, senha) {

    if (!db_usuarios || db_usuarios.length === 0) {
        console.warn("Banco de dados vazio. Tentando carregar novamente...");

        return { status: false, mensagem: 'Erro de conexão com o servidor. Tente novamente em instantes.' };
    }

    const userEncontrado = db_usuarios.find(u => u.login === login && u.senha === senha);

    if (userEncontrado) {
        usuarioCorrente = userEncontrado;
        sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));
        return { status: true, mensagem: 'Login realizado com sucesso!' };
    }

    const loginExiste = db_usuarios.find(u => u.login === login);
    if (loginExiste) {
        return { status: false, mensagem: 'Senha incorreta. Tente novamente.' };
    }

    return { status: false, mensagem: 'Usuário não encontrado.' };
}

function logoutUser() {
    usuarioCorrente = {};
    sessionStorage.removeItem('usuarioCorrente');
    window.location.href = 'login.html';
}


function registrarUsuario(nome, login, senha, email) {

    const loginExiste = db_usuarios.some(u => u.login === login);
    if (loginExiste) return Promise.reject("Este Login já está em uso.");

    const emailExiste = db_usuarios.some(u => u.email === email);
    if (emailExiste) return Promise.reject("Este E-mail já está cadastrado.");

    const novoUser = {
        id: generateUUID(),
        nome: nome,
        login: login,
        senha: senha,
        email: email,
        favoritos: []
    };

    return fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoUser)
    })
        .then(response => {
            if (!response.ok) throw new Error("Erro no servidor");
            return response.json();
        })
        .then(data => {
            db_usuarios.push(data);
            return true;
        });
}

function verificarForcaSenha(senha) {
    if (senha.length < 6) {
        return { valido: false, mensagem: "A senha deve ter pelo menos 6 caracteres." };
    }
    return { valido: true, mensagem: "" };
}


function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

async function toggleFavorito(artistaId) {
    const usuarioJSON = sessionStorage.getItem('usuarioCorrente');
    if (!usuarioJSON) {
        alert('Você precisa estar logado para favoritar artistas!');
        window.location.href = 'login.html';
        return;
    }

    const usuario = JSON.parse(usuarioJSON);


    if (!usuario.favoritos) {
        usuario.favoritos = [];
    }

    const index = usuario.favoritos.indexOf(artistaId);
    let acao = '';

    if (index > -1) {

        usuario.favoritos.splice(index, 1);
        acao = 'removido';
    } else {

        usuario.favoritos.push(artistaId);
        acao = 'adicionado';
    }

    try {

        const response = await fetch(`${apiUrl}/${usuario.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ favoritos: usuario.favoritos }),
        });

        if (!response.ok) throw new Error('Falha ao atualizar favoritos');


        sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuario));

        atualizarIconesFavoritos();

        return { sucesso: true, acao };
    } catch (erro) {
        console.error("Erro ao atualizar favoritos:", erro);
        alert('Erro ao atualizar favoritos. Tente novamente.');
        return { sucesso: false };
    }
}


function isFavorito(artistaId) {
    const usuarioJSON = sessionStorage.getItem('usuarioCorrente');
    if (!usuarioJSON) return false;

    const usuario = JSON.parse(usuarioJSON);
    return usuario.favoritos && usuario.favoritos.includes(artistaId);
}


function atualizarIconesFavoritos() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const artistaId = card.dataset.id;
        const btnFavorito = card.querySelector('.btn-favorito');
        if (btnFavorito) {
            if (isFavorito(artistaId)) {
                btnFavorito.innerHTML = '<i class="bi bi-heart-fill"></i>';
                btnFavorito.classList.add('favoritado');
            } else {
                btnFavorito.innerHTML = '<i class="bi bi-heart"></i>';
                btnFavorito.classList.remove('favoritado');
            }
        }
    });
}


async function carregarFavoritos() {
    const usuarioJSON = sessionStorage.getItem('usuarioCorrente');
    if (!usuarioJSON) {
        window.location.href = 'login.html';
        return;
    }

    const usuario = JSON.parse(usuarioJSON);
    const favoritos = usuario.favoritos || [];

    const container = document.getElementById('favoritos-container');
    const mensagemVazio = document.getElementById('mensagem-vazio');

    if (favoritos.length === 0) {
        container.style.display = 'none';
        mensagemVazio.style.display = 'block';
        return;
    }

    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('Falha ao carregar dados da API');
        const todosArtistas = await resposta.json();


        const artistasFavoritos = todosArtistas.filter(artista =>
            favoritos.includes(artista.id)
        );

        if (artistasFavoritos.length === 0) {
            container.style.display = 'none';
            mensagemVazio.style.display = 'block';
            return;
        }

        container.style.display = 'grid';
        mensagemVazio.style.display = 'none';
        renderizarArtistas(artistasFavoritos, 'favoritos-container');

    } catch (erro) {
        console.error("Erro ao carregar favoritos:", erro);
        container.innerHTML = "<p>Erro ao carregar favoritos.</p>";
    }
}


function implementarBusca() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    if (!searchInput || !searchButton) return;

    const realizarBusca = () => {
        const termo = searchInput.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.card');

        cards.forEach(card => {
            const nomeArtista = card.querySelector('p')?.textContent.toLowerCase() || '';
            if (nomeArtista.includes(termo) || termo === '') {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    searchButton.addEventListener('click', realizarBusca);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            realizarBusca();
        }
    });

    searchInput.addEventListener('input', realizarBusca);
}
