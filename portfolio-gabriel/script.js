// Função para abrir/fechar o menu em telas pequenas
function toggleMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    // Adiciona ou remove a classe 'active' que muda o display para 'block' no CSS
    if (mobileMenu.style.display === 'block') {
        mobileMenu.style.display = 'none';
    } else {
        mobileMenu.style.display = 'block';
    }
}

// Função para simular o envio do formulário
function enviarFormulario(event) {
    // Impede a página de recarregar
    event.preventDefault();

    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    if (email && mensagem) {
        alert('Obrigado pelo contato!\n\n(Isto é apenas uma simulação, nenhum e-mail foi enviado de verdade).');
        
        // Limpar os campos
        document.getElementById('email').value = '';
        document.getElementById('mensagem').value = '';
    } else {
        alert('Por favor, preencha todos os campos.');
    }
}