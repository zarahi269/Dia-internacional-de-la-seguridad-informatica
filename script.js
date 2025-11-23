document.addEventListener('DOMContentLoaded', () => {
    console.log('La página ha cargado completamente.');

    // Ejemplo de interactividad: Puedes añadir un evento a un botón, por ejemplo
    // const myButton = document.getElementById('myButton');
    // if (myButton) {
    //     myButton.addEventListener('click', () => {
    //         alert('¡Haz clic en un botón!');
    //     });
    // }

    // Aquí irían funciones más complejas para:
    // - Validar formularios
    // - Mostrar/ocultar elementos dinámicamente
    // - Cargar contenido de forma asíncrona (AJAX/Fetch)
    // - Efectos de animación
});
 document.addEventListener('DOMContentLoaded', () => {
            const passwordDisplay = document.getElementById('generated-password');
            const lengthInput = document.getElementById('length');
            const lengthDisplay = document.getElementById('length-display');
            const generateButton = document.getElementById('generate-button');
            const uppercaseCheckbox = document.getElementById('uppercase');
            const lowercaseCheckbox = document.getElementById('lowercase');
            const numbersCheckbox = document.getElementById('numbers');
            const symbolsCheckbox = document.getElementById('symbols');

            // Actualiza la longitud de la contraseña en tiempo real
            lengthInput.addEventListener('input', () => {
                lengthDisplay.textContent = lengthInput.value;
            });

            // Lógica principal para generar la contraseña
            function generatePassword(length, upper, lower, numbers, symbols) {
                const upperChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                const lowerChars = 'abcdefghijklmnopqrstuvwxyz';
                const numberChars = '0123456789';
                const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

                let validChars = '';
                if (upper) validChars += upperChars;
                if (lower) validChars += lowerChars;
                if (numbers) validChars += numberChars;
                if (symbols) validChars += symbolChars;

                if (validChars.length === 0) {
                    return 'Selecciona al menos un tipo de carácter.';
                }

                let password = '';
                for (let i = 0; i < length; i++) {
                    const randomIndex = Math.floor(Math.random() * validChars.length);
                    password += validChars[randomIndex];
                }

                return password;
            }

            // Evento al hacer clic en el botón
            generateButton.addEventListener('click', () => {
                const length = parseInt(lengthInput.value);
                const upper = uppercaseCheckbox.checked;
                const lower = lowercaseCheckbox.checked;
                const numbers = numbersCheckbox.checked;
                const symbols = symbolsCheckbox.checked;

                const newPassword = generatePassword(length, upper, lower, numbers, symbols);
                passwordDisplay.value = newPassword;
            });

            // Genera una contraseña inicial al cargar la página
            generateButton.click(); 
        });