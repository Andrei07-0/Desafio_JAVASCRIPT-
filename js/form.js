document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contato-form form');
    const termosCheckbox = document.getElementById('termos'); 
    const submitButton = document.getElementById('btn-enviar');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const formData = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value,
                telefone: document.getElementById('telefone').value,
                tipoContato: document.getElementById('tipo-contato').value,
                mensagem: document.getElementById('mensagem').value,
                aceitouTermos: document.getElementById('termos').checked,
                querNovidades: document.getElementById('novidades').checked
            };

            console.log("Dados do Formulário Capturados:");
            console.log(formData);

            alert("Mensagem enviada com sucesso! (Verifique o console para ver os dados)");
            
            contactForm.reset();
            
            if(submitButton) {
                submitButton.disabled = true;
            }
        });
    }

    if (termosCheckbox && submitButton) {
        termosCheckbox.addEventListener('change', () => {
            submitButton.disabled = !termosCheckbox.checked;
        });
    }

    if (submitButton) {
        submitButton.addEventListener('mouseover', () => {
            if (!submitButton.disabled) {
                submitButton.style.transform = 'scale(1.05)';
                submitButton.style.backgroundColor = '#003478'; 
            }
        });
        submitButton.addEventListener('mouseout', () => {
            if (!submitButton.disabled) {
                submitButton.style.transform = 'scale(1)';
                submitButton.style.backgroundColor = ''; 
            }
        });
    }
});