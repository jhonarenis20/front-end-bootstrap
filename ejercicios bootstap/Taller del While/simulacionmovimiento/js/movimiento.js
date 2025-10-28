/**Si la fuerza aplicada es cero, el objeto permanece en reposo. Si la fuerza es distinta de cero, se calcula la aceleración con: a=Fma = \frac{F}{m} Y se actualiza la velocidad: v=v+a×tv = v + a \times t donde t = 1s. Condiciones adicionales: • Se debe contar cuántos segundos el objeto ha estado en movimiento. • Se debe acumular la distancia total recorrida con: d=v×td = v \times t • El programa finaliza cuando el usuario ingresa una fuerza de 0 */
// autor: Jesus Cancino
// fecha: 17/10/2025

// Estado de la simulación
let velocidad = 0; // m/s
let segundos = 0;
let distanciaTotal = 0; // m
let terminado = false;

// Elementos del DOM
let form = document.getElementById('movForm');
let masaInput = document.getElementById('masaInput');
let fuerzaInput = document.getElementById('fuerzaInput');
let ultimoP = document.getElementById('ultimo');
let acumuladosP = document.getElementById('acumulados');
let summaryArea = document.getElementById('summaryArea');
let resetBtn = document.getElementById('resetBtn');

function actualizarAcumulados() {
	acumuladosP.innerHTML = `Segundos en movimiento: ${segundos}<br>Distancia total: ${distanciaTotal.toFixed(2)} m`;
}

function mostrarUltimo(masa, fuerza, aceleracion, velocidad, distancia) {
	ultimoP.innerHTML = `Masa: ${masa} kg<br>Fuerza: ${fuerza} N<br>Aceleración: ${aceleracion.toFixed(2)} m/s²<br>Velocidad: ${velocidad.toFixed(2)} m/s<br>Distancia recorrida: ${distancia.toFixed(2)} m`;
}

function mostrarResumenFinal() {
	summaryArea.innerHTML = `
		<div class="alert alert-info" role="alert">
			<h5>Resumen final</h5>
			<p>Segundos en movimiento: <strong>${segundos}</strong></p>
			<p>Distancia total recorrida: <strong>${distanciaTotal.toFixed(2)} m</strong></p>
		</div>
	`;
}

form.addEventListener('submit', function (e) {
	e.preventDefault();
	if (terminado) return;

	let masa = parseFloat(masaInput.value);
	let fuerza = parseFloat(fuerzaInput.value);
	let t = 1; // segundos

	if (isNaN(masa) || masa <= 0) {
		alert('Ingrese una masa válida (>0).');
		return;
	}
	if (isNaN(fuerza)) {
		alert('Ingrese una fuerza válida.');
		return;
	}

	if (fuerza === 0) {
		terminado = true;
		mostrarResumenFinal();
		ultimoP.textContent = 'Simulación finalizada por fuerza cero.';
		calcularBtnDisabled(true);
		return;
	}

	// Calcular aceleración y actualizar velocidad
	let aceleracion = fuerza / masa;
	velocidad = velocidad + aceleracion * t;
	segundos += 1;
	let distancia = velocidad * t;
	distanciaTotal += distancia;

	mostrarUltimo(masa, fuerza, aceleracion, velocidad, distancia);
	actualizarAcumulados();
	fuerzaInput.value = '';
	fuerzaInput.focus();
});

resetBtn.addEventListener('click', function () {
	velocidad = 0;
	segundos = 0;
	distanciaTotal = 0;
	terminado = false;
	ultimoP.textContent = 'Aún no se ha simulado nada.';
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