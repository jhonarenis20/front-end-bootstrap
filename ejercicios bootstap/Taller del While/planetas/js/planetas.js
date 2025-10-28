/**description  Cálculo del Peso en Diferentes Planetas Enunciado: Se calculará el peso (W) de un objeto en diferentes planetas usando la ecuación: W=m×gW = m \times g Donde g es la gravedad del planeta. El usuario podrá elegir: 1. Tierra (9.81 m/s²) 2. Marte (3.71 m/s²) 3. Júpiter (24.79 m/s²) Condiciones adicionales: • Se debe acumular la suma total de todos los pesos calculados. • Se debe contar cuántas veces se ha realizado un cálculo. • El programa se repetirá hasta que el usuario ingrese una masa negativa.
 * autor: Meller Garnica
 *fecha: 17/10/2025
*/

// Variables de estado
let gravedades = {
	tierra: 9.81,
	marte: 3.71,
	jupiter: 24.79,
};

let sumaTotal = 0; // Newtons acumulados
let contador = 0; // número de cálculos realizados
let terminado = false;

// Elementos del DOM
let form = document.getElementById('pesoForm');
let masaInput = document.getElementById('masaInput');
let planetaSelect = document.getElementById('planetaSelect');
let ultimoP = document.getElementById('ultimo');
let acumuladosP = document.getElementById('acumulados');
let summaryArea = document.getElementById('summaryArea');
let resetBtn = document.getElementById('resetBtn');

function actualizarAcumulados() {
	acumuladosP.innerHTML = `Suma total: ${sumaTotal.toFixed(2)} N<br>Conteo: ${contador}`;
}

function mostrarUltimo(masa, planeta, peso) {
	ultimoP.textContent = `Masa: ${masa} kg — Planeta: ${planeta} — Peso: ${peso.toFixed(2)} N`;
}

function mostrarResumenFinal() {
	summaryArea.innerHTML = `
		<div class="alert alert-info" role="alert">
			<h5>Resumen final</h5>
			<p>Suma total de pesos: <strong>${sumaTotal.toFixed(2)} N</strong></p>
			<p>Total de cálculos realizados: <strong>${contador}</strong></p>
		</div>
	`;
}

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (terminado) return;

	let masa = parseFloat(masaInput.value);
	let planetaKey = planetaSelect.value;

	if (isNaN(masa)) {
		alert('Ingrese una masa válida.');
		return;
	}

	if (masa < 0) {
		// condición de parada
		terminado = true;
		mostrarResumenFinal();
		ultimoP.textContent = 'Proceso terminado por ingreso de masa negativa.';
		calcularBtnDisabled(true);
		return;
	}

	let g = gravedades[planetaKey] ?? gravedades.tierra;
	let peso = masa * g;

	// actualizar acumuladores
	sumaTotal += peso;
	contador += 1;

	mostrarUltimo(masa, capitalize(planetaKey), peso);
	actualizarAcumulados();
	masaInput.value = '';
	masaInput.focus();
});

resetBtn.addEventListener('click', function () {
	sumaTotal = 0;
	contador = 0;
	terminado = false;
	ultimoP.textContent = 'Aún no se ha calculado nada.';
	summaryArea.innerHTML = '';
	actualizarAcumulados();
	calcularBtnDisabled(false);
});

function calcularBtnDisabled(disabled) {
	let btn = document.getElementById('calcularBtn');
	if (btn) btn.disabled = !!disabled;
}

function capitalize(s) {
	if (typeof s !== 'string' || !s.length) return s;
	return s.charAt(0).toUpperCase() + s.slice(1);
}

// Inicializar vista
actualizarAcumulados();

