// Definir a data atual no formato brasileiro
function setSubmissionDate() {
    const now = new Date();
    const options = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('submission-date').textContent = 
        now.toLocaleDateString('pt-BR', options) + 'h';
}

// Gerar número de protocolo aleatório
function generateProtocolNumber() {
    const prefix = 'CT-2023-';
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return prefix + randomNum;
}

// Simular download do comprovante
function setupDownloadButton() {
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Simular tempo de processamento
        downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando...';
        downloadBtn.disabled = true;
        
        setTimeout(function() {
            alert('Comprovante de submissão baixado com sucesso!');
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Salvar Comprovante';
            downloadBtn.disabled = false;
        }, 1500);
    });
}

// Simular redirecionamento para página inicial
function setupHomeButton() {
    const homeBtn = document.getElementById('home-btn');
    homeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Adicionar efeito visual antes do redirecionamento
        homeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecionando...';
        homeBtn.disabled = true;
        
        setTimeout(function() {
            alert('Redirecionando para a página inicial...');
            // window.location.href = 'index.html'; // Descomente para redirecionar de verdade
            homeBtn.innerHTML = '<i class="fas fa-home"></i> Página Inicial';
            homeBtn.disabled = false;
        }, 1000);
    });
}

// Adicionar efeito de digitação no subtítulo
function typeWriterEffect() {
    const subtitle = document.querySelector('.subtitle');
    const originalText = subtitle.textContent;
    subtitle.textContent = '';
    
    let i = 0;
    const speed = 30;
    
    function typeWriter() {
        if (i < originalText.length) {
            subtitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }
    
    // Iniciar efeito após a animação do ícone
    setTimeout(typeWriter, 1000);
}

// Inicializar todas as funcionalidades quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    setSubmissionDate();
    setupDownloadButton();
    setupHomeButton();
    typeWriterEffect();
    
    // Atualizar número de protocolo
    const protocolElement = document.querySelector('.detail-item:first-child .detail-value');
    protocolElement.textContent = generateProtocolNumber();
    
    // Adicionar efeito de fade-in para o container
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(function() {
        container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// Adicionar mensagem de confirmação ao sair da página
window.addEventListener('beforeunload', function(e) {
    // Esta função pode ser usada para mostrar uma mensagem de confirmação
    // mas navegadores modernos limitam esse comportamento
});