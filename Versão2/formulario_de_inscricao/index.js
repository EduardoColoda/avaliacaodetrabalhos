// Função para formatar CPF
document.getElementById('cpf').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    if (value.length > 9) {
        value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else if (value.length > 6) {
        value = value.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    } else if (value.length > 3) {
        value = value.replace(/(\d{3})(\d+)/, '$1.$2');
    }
    
    e.target.value = value;
});

// Função para formatar CEP
document.getElementById('cep').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 8) {
        value = value.slice(0, 8);
    }
    
    if (value.length > 5) {
        value = value.replace(/(\d{5})(\d+)/, '$1-$2');
    }
    
    e.target.value = value;
});

// Função para formatar telefone
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    if (value.length > 10) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (value.length > 6) {
        value = value.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/(\d{2})(\d+)/, '($1) $2');
    }
    
    e.target.value = value;
});

// Validação de formulário
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const requiredFields = document.querySelectorAll('input[required], select[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('invalid');
            isValid = false;
            
            const errorElement = field.nextElementSibling;
            if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.style.display = 'block';
            }
        } else {
            field.classList.remove('invalid');
            
            const errorElement = field.nextElementSibling;
            if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.style.display = 'none';
            }
        }
    });
    
    // Validação de e-mail
    const emailField = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailField.value && !emailPattern.test(emailField.value)) {
        emailField.classList.add('invalid');
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    }
    
    // Validação do arquivo
    const fileField = document.getElementById('articleFile');
    if (fileField.files.length > 0) {
        const fileName = fileField.files[0].name;
        const fileExtension = fileName.split('.').pop().toLowerCase();
        
        if (fileExtension !== 'doc' && fileExtension !== 'docx') {
            fileField.classList.add('invalid');
            document.getElementById('fileError').textContent = 'Por favor, anexe apenas arquivos .doc ou .docx';
            document.getElementById('fileError').style.display = 'block';
            isValid = false;
        } else {
            fileField.classList.remove('invalid');
            document.getElementById('fileError').style.display = 'none';
        }
    }
    
    // Validação do checkbox de confirmação
    const confirmationField = document.getElementById('confirmation');
    if (!confirmationField.checked) {
        confirmationField.classList.add('invalid');
        document.getElementById('confirmationError').style.display = 'block';
        isValid = false;
    } else {
        confirmationField.classList.remove('invalid');
        document.getElementById('confirmationError').style.display = 'none';
    }
    
    if (isValid) {
        // Simulação de envio bem-sucedido
        alert('Formulário enviado com sucesso! O artigo foi submetido para avaliação.');
        this.reset();
    }
});

// Remover estado de erro quando o usuário começa a digitar
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('invalid');
        const errorElement = this.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.style.display = 'none';
        }
    });
});

// Validação específica para o campo de arquivo
document.getElementById('articleFile').addEventListener('change', function() {
    if (this.files.length > 0) {
        const fileName = this.files[0].name;
        const fileExtension = fileName.split('.').pop().toLowerCase();
        
        if (fileExtension !== 'doc' && fileExtension !== 'docx') {
            this.classList.add('invalid');
            document.getElementById('fileError').textContent = 'Por favor, anexe apenas arquivos .doc ou .docx';
            document.getElementById('fileError').style.display = 'block';
        } else {
            this.classList.remove('invalid');
            document.getElementById('fileError').style.display = 'none';
        }
    }
});

// Validação específica para o checkbox
document.getElementById('confirmation').addEventListener('change', function() {
    if (this.checked) {
        this.classList.remove('invalid');
        document.getElementById('confirmationError').style.display = 'none';
    }
});