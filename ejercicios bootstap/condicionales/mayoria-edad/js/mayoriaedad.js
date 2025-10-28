/**
 * Determinación de Mayoría de Edad y Promedio de Edades
 * Enunciado: Crear un diagrama de flujo que reciba las edades de tres personas, luego:
 * - Determine si cada persona es mayor de edad (edad ≥ 18).
 * - Calcule el promedio de las tres edades.
 * - Si el promedio es mayor o igual a 18, indicar que el grupo está en la mayoría de edad.
 * Fórmula: Promedio = (Edad1 + Edad2 + Edad3) / 3
 */

document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('mayoriaEdadForm');
	let resultado = document.getElementById('resultado');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener nombres y edades
		let nombres = [
			document.getElementById('nombre1').value.trim(),
			document.getElementById('nombre2').value.trim(),
			document.getElementById('nombre3').value.trim()
		];
		let edades = [
			parseInt(document.getElementById('edad1').value),
			parseInt(document.getElementById('edad2').value),
			parseInt(document.getElementById('edad3').value)
		];

		// Validar
		if (nombres.some(n => n === '') || edades.some(ed => isNaN(ed) || ed < 0)) {
			resultado.className = 'alert alert-danger';
			resultado.innerHTML = 'Por favor ingrese nombres y edades válidas para todos.';
			return;
		}

		// Determinar mayoría de edad individual
		let lista = '<ul class="mb-2">';
		for (let i = 0; i < 3; i++) {
			if (edades[i] >= 18) {
				lista += `<li><span class="badge bg-success">${nombres[i]} (${edades[i]}) es mayor de edad</span></li>`;
			} else {
				lista += `<li><span class="badge bg-warning text-dark">${nombres[i]} (${edades[i]}) es menor de edad</span></li>`;
			}
		}
		lista += '</ul>';

		// Calcular promedio
		let promedio = (edades[0] + edades[1] + edades[2]) / 3;

		// Mensaje de grupo
		let grupoMsg = '';
		if (promedio >= 18) {
			grupoMsg = `<span class="badge bg-primary">El grupo está en la mayoría de edad (promedio: ${promedio.toFixed(2)})</span>`;
		} else {
			grupoMsg = `<span class="badge bg-secondary">El grupo NO está en la mayoría de edad (promedio: ${promedio.toFixed(2)})</span>`;
		}

		resultado.className = 'alert alert-info';
		resultado.innerHTML = lista + '<hr>' + grupoMsg;
	});
});