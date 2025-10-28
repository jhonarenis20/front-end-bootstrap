// Variables para el cálculo
let sumaTotal = 0; // kg·m/s acumulados
let contador = 0; // número de cálculos realizados
let continuar = true;

// Elementos del DOM
let form = document.getElementById('ctmForm');
let masaInput = document.getElementById('masaInput');
let velocidadInput = document.getElementById('velocidadInput');
let ultimoP = document.getElementById('ultimo');
let acumuladosP = document.getElementById('acumulados');
let summaryArea = document.getElementById('summaryArea');
let resetBtn = document.getElementById('resetBtn');
let calcularBtn = document.getElementById('calcularBtn');

// Funciones de UI
function actualizarUI(masa, velocidad, ctm) {
    // Mostrar último cálculo
    if (ctm !== null) {
        ultimoP.textContent = `Masa: ${masa} kg — Velocidad: ${velocidad} m/s — Cantidad de movimiento: ${ctm.toFixed(2)} kg·m/s`;
    }
    
    // Actualizar acumulados
    acumuladosP.innerHTML = `Suma total: ${sumaTotal.toFixed(2)} kg·m/s<br>Conteo: ${contador}`;
}

function mostrarResumenFinal() {
    summaryArea.innerHTML = `
        <div class="alert alert-info" role="alert">
            <h5>Resumen final</h5>
            <p>Suma total de cantidad de movimiento: <strong>${sumaTotal.toFixed(2)} kg·m/s</strong></p>
            <p>Total de cálculos realizados: <strong>${contador}</strong></p>
        </div>
    `;
    ultimoP.textContent = 'Proceso terminado por ingreso de velocidad negativa.';
    calcularBtn.disabled = true;
}// Función principal usando while
async function calcularCantidadMovimiento() {
    while (continuar) {
        // Esperar el envío del formulario
        let formData = await new Promise(resolve => {
            form.onsubmit = function(e) {
                e.preventDefault();
                let masa = parseFloat(masaInput.value);
                let velocidad = parseFloat(velocidadInput.value);
                resolve({ masa, velocidad });
            };
        });

        let { masa, velocidad } = formData;

        // Validaciones
        if (isNaN(masa) || masa <= 0) {
            alert('Ingrese una masa válida (>0).');
            continue;
        }
        if (isNaN(velocidad)) {
            alert('Ingrese una velocidad válida.');
            continue;
        }

        // Verificar condición de parada
        if (velocidad < 0) {
            continuar = false;
            mostrarResumenFinal();
            break;
        }

        // Calcular y acumular
        let ctm = masa * velocidad;
        sumaTotal += ctm;
        contador++;

        // Actualizar UI y preparar siguiente entrada
        actualizarUI(masa, velocidad, ctm);
        velocidadInput.value = '';
        velocidadInput.focus();
    }
}

// Iniciar el bucle while
form.addEventListener('submit', function (e) {
    e.preventDefault();
});

resetBtn.addEventListener('click', function() {
    sumaTotal = 0;
    contador = 0;
    continuar = true;
    calcularBtn.disabled = false;
    ultimoP.textContent = 'Aún no se ha calculado nada.';
    summaryArea.innerHTML = '';
    actualizarUI(0, 0, null);
    calcularCantidadMovimiento(); // Reiniciar el bucle
});

// Inicializar vista y comenzar el proceso
actualizarUI(0, 0, null);
calcularCantidadMovimiento();
