/**
 * Logica e Comportamentos da Landing Page - Sorriso Perfeito
 * Foco em Engenharia UI/UX Vanilla JavaScript Puro (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- SELETORES DO DOM ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const menuToggleBtn = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('form-contato');
    const backToTopBtn = document.getElementById('back-to-top');
    
    // Elementos do Modal Customizado
    const customModal = document.getElementById('custom-alert');
    const modalMessage = document.getElementById('modal-message');
    const modalCloseBtn = document.getElementById('modal-close');

    // ==========================================================================
    // 1. ALTERNÂNCIA DE TEMA (LIGHT/DARK) E PERSISTÊNCIA NO LOCAL STORAGE
    // ==========================================================================
    const aplicarTemaSalvo = () => {
        const temaPreferido = localStorage.getItem('theme') || 'light-mode';
        if (temaPreferido === 'dark-mode') {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            themeToggleBtn.querySelector('.theme-icon').textContent = '☀️';
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            themeToggleBtn.querySelector('.theme-icon').textContent = '🌙';
        }
    };

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('light-mode')) {
            document.body.classList.replace('light-mode', 'dark-mode');
            themeToggleBtn.querySelector('.theme-icon').textContent = '☀️';
            localStorage.setItem('theme', 'dark-mode');
        } else {
            document.body.classList.replace('dark-mode', 'light-mode');
            themeToggleBtn.querySelector('.theme-icon').textContent = '🌙';
            localStorage.setItem('theme', 'light-mode');
        }
    });

    // ==========================================================================
    // 2. MENU HAMBÚRGUER RESPONSIVO (DESAFIO EXTRA)
    // ==========================================================================
    const fecharMenuMobile = () => {
        menuToggleBtn.classList.remove('active');
        navMenu.classList.remove('active');
    };

    menuToggleBtn.addEventListener('click', () => {
        menuToggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fecha o menu móvel ao clicar em qualquer link interno
    navLinks.forEach(link => {
        link.addEventListener('click', fecharMenuMobile);
    });

    // ==========================================================================
    // 3. BOTÃO VOLTAR AO TOPO (DESAFIO EXTRA)
    // ==========================================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================================================
    // 4. INTERCEPTAÇÃO, VALIDAÇÃO DE CAMPOS E MODAL DE FEEDBACK
    // ==========================================================================
    const abrirModal = (nomePaciente) => {
        modalMessage.innerHTML = `Obrigado pelo contato, <strong>${nomePaciente}</strong>!<br>Mensagem recebida com sucesso.`;
        document.getElementById('custom-modal').classList.add('active');
    };

    const fecharModal = () => {
        document.getElementById('custom-modal').classList.remove('active');
    };

    modalCloseBtn.addEventListener('click', fecharModal);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o reload síncrono padrão do navegador

        const nomeInput = document.getElementById('nome');
        const emailInput = document.getElementById('email');
        const mensagemInput = document.getElementById('mensagem');

        // Validação defensiva front-end limpa
        if (!nomeInput.value.trim() || !emailInput.value.trim() || !mensagemInput.value.trim()) {
            alert('Por favor, preencha todos os campos do formulário.');
            return;
        }

        // Simulação estruturada de Payload de envio de Dados
        const payloadPaciente = {
            nome: nomeInput.value.trim(),
            email: emailInput.value.trim(),
            mensagem: mensagemInput.value.trim(),
            dataEnvio: new Date().toLocaleDateString('pt-BR')
        };

        // Dispara o feedback moderno na tela sem interrupção de fluxo
        abrirModal(payloadPaciente.nome);

        // Limpa o formulário de conversão após submissão de sucesso
        contactForm.reset();
    });

    // Inicialização assíncrona de estilos de preferência
    aplicarTemaSalvo();
});