

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contato-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

        
            const formData = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value,
                telefone: document.getElementById('telefone').value,
                tipoContato: document.getElementById('tipo-contato').value,
                mensagem: document.getElementById('mensagem').value,
            };

            
            console.log("Dados do Formulário Capturados:");
            console.log(formData);

            alert("Mensagem enviada com sucesso! (Verifique o console para ver os dados)");
            
            
            contactForm.reset();
        });
    }

    
    const submitButton = document.querySelector('.btn-enviar');
    if (submitButton) {
        submitButton.addEventListener('mouseover', () => {
            submitButton.style.transform = 'scale(1.05)';
            submitButton.style.backgroundColor = '#003478'; 
        });
        submitButton.addEventListener('mouseout', () => {
            submitButton.style.transform = 'scale(1)';
             submitButton.style.backgroundColor = ''; 
        });
    }
});