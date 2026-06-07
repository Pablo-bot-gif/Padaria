/*
AF - Avaliação Final - Linguagens de Programação
Tema do Projeto: Padaria Aconchego
Aluno 1: Pablo Eduardo da Silva Armando - RA: 250874
Professor: Abimael de Oliveira
Data de entrega: 07/06
*/

// =============================================
// 1. BOTÃO VOLTAR AO TOPO
// =============================================
const btnTopo = document.querySelector('#btnTopo');

if (btnTopo) {
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            btnTopo.classList.add('mostrar');
        } else {
            btnTopo.classList.remove('mostrar');
        }
    });

    btnTopo.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =============================================
// 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// =============================================
const formulario = document.querySelector('#formContato');

if (formulario) {
    formulario.addEventListener('submit', function (event) {
        event.preventDefault();

        const nome = document.querySelector('#nome').value.trim();
        const email = document.querySelector('#email').value.trim();
        const telefone = document.querySelector('#telefone').value.trim();
        const assunto = document.querySelector('#assunto').value;
        const mensagem = document.querySelector('#mensagem').value.trim();

        if (nome === '' || email === '' || assunto === '' || mensagem === '') {
            mostrarAlerta('Por favor, preencha todos os campos obrigatórios.', 'erro');
            return;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            mostrarAlerta('Por favor, insira um endereço de e-mail válido.', 'erro');
            return;
        }

        const msgSucesso = document.querySelector('#mensagemSucesso');
        if (msgSucesso) {
            msgSucesso.classList.add('mostrar');
            msgSucesso.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        formulario.reset();

        setTimeout(function () {
            if (msgSucesso) {
                msgSucesso.classList.remove('mostrar');
            }
        }, 5000);
    });
}

function mostrarAlerta(msg, tipo) {
    const alerta = document.querySelector('#alertaFormulario');
    if (alerta) {
        alerta.textContent = msg;
        alerta.className = tipo === 'erro'
            ? 'alert alert-danger mt-3'
            : 'alert alert-success mt-3';
        alerta.style.display = 'block';

        setTimeout(function () {
            alerta.style.display = 'none';
        }, 4000);
    }
}

// =============================================
// 3. FILTROS DA GALERIA
// =============================================
const btnsFiltro = document.querySelectorAll('.btn-filtro');
const cardsGaleria = document.querySelectorAll('[data-categoria]');

if (btnsFiltro.length > 0) {
    btnsFiltro.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Remove ativo de todos os botões
            btnsFiltro.forEach(function (b) { b.classList.remove('ativo'); });
            btn.classList.add('ativo');

            const filtro = btn.getAttribute('data-filtro');

            cardsGaleria.forEach(function (card) {
                const wrapper = card.closest('.col-md-4, .col-sm-6, [class*="col-"]');
                const el = wrapper || card;

                if (filtro === 'todos' || card.getAttribute('data-categoria') === filtro) {
                    el.style.display = '';
                    el.style.animation = 'aparecer 0.4s ease';
                } else {
                    el.style.display = 'none';
                }
            });
        });
    });
}

// =============================================
// 4. EFEITO NOS CARDS DA GALERIA (destaque JS)
// =============================================
const cards = document.querySelectorAll('.card-galeria, .card-produto');

cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
        card.classList.add('card-destaque-js');
    });

    card.addEventListener('mouseleave', function () {
        card.classList.remove('card-destaque-js');
    });
});

// =============================================
// 5. TEMA ESCURO / CLARO
// =============================================
const btnTema = document.querySelector('#btnTema');

if (btnTema) {
    // Recupera preferência salva (se existir no sessionStorage)
    const temaAtual = sessionStorage.getItem('tema');
    if (temaAtual === 'escuro') {
        document.body.classList.add('tema-escuro');
        btnTema.textContent = '☀️ Tema Claro';
    }

    btnTema.addEventListener('click', function () {
        document.body.classList.toggle('tema-escuro');

        if (document.body.classList.contains('tema-escuro')) {
            btnTema.textContent = '☀️ Tema Claro';
            sessionStorage.setItem('tema', 'escuro');
        } else {
            btnTema.textContent = '🌙 Tema Escuro';
            sessionStorage.setItem('tema', 'claro');
        }
    });
}

// =============================================
// 6. ANIMAÇÃO AO ROLAR (Intersection Observer)
// =============================================
const elementosAnimados = document.querySelectorAll('.card-produto, .card-galeria, .card-novidade, .promo-card, .numero-card');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animado');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elementosAnimados.forEach(function (el) {
        observer.observe(el);
    });
}

// =============================================
// 7. NAVBAR ATIVA - destaca link da página atual
// =============================================
const navLinks = document.querySelectorAll('.nav-link');
const paginaAtual = window.location.pathname.split('/').pop();

navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === paginaAtual || (paginaAtual === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});

// =============================================
// 8. MÁSCARA DE TELEFONE
// =============================================
const campoTelefone = document.querySelector('#telefone');

if (campoTelefone) {
    campoTelefone.addEventListener('input', function () {
        let valor = this.value.replace(/\D/g, '');
        if (valor.length > 11) valor = valor.slice(0, 11);

        if (valor.length <= 10) {
            valor = valor.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        } else {
            valor = valor.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        }

        this.value = valor;
    });
}
