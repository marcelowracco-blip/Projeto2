// Função para o formulário de contato
// Função para o formulário de contato (enviar para WhatsApp)
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Pegar os valores dos campos
            const nome = document.getElementById('nome')?.value;
            const email = document.getElementById('email')?.value;
            const telefone = document.getElementById('telefone')?.value;
            const assunto = document.getElementById('assunto')?.value;
            const mensagem = document.getElementById('mensagem')?.value;
            
            // Validar campos obrigatórios
            if (!nome || !email || !telefone || !assunto || !mensagem) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Validar formato do email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }
            
            // Validar telefone (pelo menos 10 dígitos)
            const telefoneLimpo = telefone.replace(/\D/g, '');
            if (telefoneLimpo.length < 10) {
                alert('Por favor, insira um telefone válido com DDD (ex: 83999999999)');
                return;
            }
            
            // Criar mensagem formatada para WhatsApp
            const mensagemWhatsApp = `*NOVO CONTATO DO SITE*%0A%0A` +
                `*Nome:* ${nome}%0A` +
                `*E-mail:* ${email}%0A` +
                `*Telefone:* ${telefone}%0A` +
                `*Assunto:* ${assunto}%0A` +
                `*Mensagem:*%0A${mensagem}%0A%0A` +
                `*Data:* ${new Date().toLocaleString('pt-BR')}`;
            
            // Link do WhatsApp com a mensagem
            const whatsappLink = `https://wa.me/message/SLEBVWDLNB5CP1?text=${mensagemWhatsApp}`;
            
            // Abrir WhatsApp com a mensagem
            window.open(whatsappLink, '_blank');
            
            // Limpar formulário após envio
            contactForm.reset();
            
            // Mostrar mensagem de confirmação
            setTimeout(() => {
                alert('✓ Mensagem preparada! O WhatsApp será aberto para você enviar.\n\nClique em enviar para finalizar.');
            }, 500);
        });
    }
}

// Reinicializar todas as funções
document.addEventListener('DOMContentLoaded', () => {
    // Carregar produtos
    if (document.getElementById('produtosGrid')) {
        carregarProdutos('produtosGrid', 4);
    }
    if (document.getElementById('todosProdutos')) {
        carregarProdutos('todosProdutos');
    }
    
    // Inicializar funcionalidades
    initMobileMenu();
    initBackToTop();
    initScrollAnimation();
    initNewsletter();
    initContactForm(); // Função de contato
});