/**
 * Determinar la Fuerza de un Objeto y Compararla con un Límite
 * Enunciado: Diseñar un diagrama de flujo que calcule la fuerza ejercida por un objeto y determine si es mayor o menor que un valor umbral.
 * - Pedir al usuario la masa (kg) y la aceleración (m/s²).
 * - Calcular la fuerza usando la segunda ley de Newton.
 *   Fórmula: F = m × a
 * - Si Fuerza ≥ 100N, imprimir 'La fuerza es alta'.
 * - Si Fuerza < 100N, imprimir 'La fuerza es baja'
 */

document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('fuerzaForm');
	let resultado = document.getElementById('resultado');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener valores
		let masa = parseFloat(document.getElementById('masa').value);
		let aceleracion = parseFloat(document.getElementById('aceleracion').value);

		// Validar
		if (isNaN(masa) || masa < 0 || isNaN(aceleracion)) {
			resultado.className = 'alert alert-danger';
			resultado.innerHTML = 'Por favor ingrese valores válidos para masa y aceleración.';
			return;
		}

		// Calcular fuerza
		let fuerza = masa * aceleracion;

		// Clasificación
		let clasificacion = '';
		if (fuerza >= 100) {
			clasificacion = '<span class="badge bg-success">La fuerza es alta</span>';
		} else {
			clasificacion = '<span class="badge bg-warning text-dark">La fuerza es baja</span>';
		}

		resultado.className = 'alert alert-info';
		resultado.innerHTML = `
			<h5>Fuerza: <strong>${fuerza.toFixed(2)} N</strong></h5>
			<div class="mt-2">${clasificacion}</div>
		`;
	});
});