/**
 * Comparación de dos cuerpos en caída libre
 * Enunciado: Diseñar un diagrama de flujo que reciba la masa de dos cuerpos en caída libre, calcule la fuerza gravitacional de cada uno y determine:
 * • Cuál cuerpo ejerce mayor fuerza gravitacional.
 * • Si ambas fuerzas son iguales.
 * Fórmula (Segunda Ley de Newton considerando gravedad):
 *   F = m × g, donde g = 9.81 m/s² (gravedad terrestre)
 */

document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('caidaLibreForm');
	let resultado = document.getElementById('resultado');
	let g = 9.81;
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener masas
		let masa1 = parseFloat(document.getElementById('masa1').value);
		let masa2 = parseFloat(document.getElementById('masa2').value);

		// Validar
		if (isNaN(masa1) || masa1 < 0 || isNaN(masa2) || masa2 < 0) {
			resultado.className = 'alert alert-danger';
			resultado.innerHTML = 'Por favor ingrese masas válidas para ambos cuerpos.';
			return;
		}

		// Calcular fuerzas
		let fuerza1 = masa1 * g;
		let fuerza2 = masa2 * g;

		// Comparar fuerzas
		let comparacion = '';
		if (fuerza1 > fuerza2) {
			comparacion = `<span class="badge bg-success">El cuerpo 1 ejerce mayor fuerza gravitacional (${fuerza1.toFixed(2)} N)</span>`;
		} else if (fuerza2 > fuerza1) {
			comparacion = `<span class="badge bg-primary">El cuerpo 2 ejerce mayor fuerza gravitacional (${fuerza2.toFixed(2)} N)</span>`;
		} else {
			comparacion = `<span class="badge bg-warning text-dark">Ambas fuerzas son iguales (${fuerza1.toFixed(2)} N)</span>`;
		}

		resultado.className = 'alert alert-info';
		resultado.innerHTML = `
			<ul class="mb-2">
				<li>Fuerza Cuerpo 1: <strong>${fuerza1.toFixed(2)} N</strong></li>
				<li>Fuerza Cuerpo 2: <strong>${fuerza2.toFixed(2)} N</strong></li>
			</ul>
			<hr>
			<div class="mt-2">${comparacion}</div>
		`;
	});
});