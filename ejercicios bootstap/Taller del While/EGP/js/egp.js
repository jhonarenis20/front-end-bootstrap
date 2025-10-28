/**  Cálculo de la Energía Potencial Gravitatoria Enunciado: Se calculará la energía potencial gravitatoria (Epg) de un objeto según la ecuación: Epg=m×g×hEpg = m \times g \times h Donde: • m es la masa del objeto. • g es la aceleración de la gravedad (9.81 m/s² en la Tierra). • h es la altura desde la que se encuentra el objeto. Condiciones adicionales: • Se debe acumular la suma total de la energía potencial calculada. • Se debe contar cuántas veces se ha calculado la energía potencial. • El programa se repetirá hasta que el usuario ingrese una altura negativa.  */

// Constante de gravedad
let g = 9.81; // m/s²

// Estado
let sumaTotal = 0; // Joules acumulados
let contador = 0; // número de cálculos realizados
let terminado = false;

// Elementos del DOM
let masaInput = document.getElementById('masaInput');
let alturaInput = document.getElementById('alturaInput');
let ultimoP = document.getElementById('ultimo');
let acumuladosP = document.getElementById('acumulados');
let summaryArea = document.getElementById('summaryArea');
let resetBtn = document.getElementById('resetBtn');
let form = document.getElementById('egpForm');

function actualizarAcumulados() {
	acumuladosP.innerHTML = `Suma total: ${sumaTotal.toFixed(2)} J<br>Conteo: ${contador}`;
}

function mostrarUltimo(masa, altura, epg) {
	ultimoP.textContent = `Masa: ${masa} kg — Altura: ${altura} m — Energía potencial: ${epg.toFixed(2)} J`;
}

function mostrarResumenFinal() {
	summaryArea.innerHTML = `
		<div class="alert alert-info" role="alert">
			<h5>Resumen final</h5>
			<p>Suma total de energía potencial: <strong>${sumaTotal.toFixed(2)} J</strong></p>
			<p>Total de cálculos realizados: <strong>${contador}</strong></p>
		</div>
	`;
}

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (terminado) return;

	let masa = parseFloat(masaInput.value);
	let altura = parseFloat(alturaInput.value);

	if (isNaN(masa) || masa <= 0) {
		alert('Ingrese una masa válida (>0).');
		return;
	}
	if (isNaN(altura)) {
		alert('Ingrese una altura válida.');
		return;
	}

	if (altura < 0) {
		terminado = true;
		mostrarResumenFinal();
		ultimoP.textContent = 'Proceso terminado por ingreso de altura negativa.';
		calcularBtnDisabled(true);
		return;
	}

	let epg = masa * g * altura;
	sumaTotal += epg;
	contador += 1;

	mostrarUltimo(masa, altura, epg);
	actualizarAcumulados();
	alturaInput.value = '';
	alturaInput.focus();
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

// Inicializar vista
actualizarAcumulados();