/**
 * 8. Cálculo de la aceleración de un objeto sometido a una fuerza
 * Enunciado: Diseñar un diagrama de flujo que permita calcular la aceleración de un objeto sometido a una fuerza dada su masa.
 * • Pedir al usuario:
 *   o Masa del objeto (kg)
 *   o Fuerza aplicada (N)
 * • Calcular la aceleración con la segunda ley de Newton:
 *   Fórmula: a = F / m
 * • Determinar si la aceleración es alta o baja según un umbral de 5 m/s²
 */

document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('aceleracionForm');
	let resultado = document.getElementById('resultado');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener valores
		let masa = parseFloat(document.getElementById('masa').value);
		let fuerza = parseFloat(document.getElementById('fuerza').value);

		// Validar
		if (isNaN(masa) || masa <= 0 || isNaN(fuerza)) {
			resultado.className = 'alert alert-danger';
			resultado.innerHTML = 'Por favor ingrese valores válidos para masa y fuerza.';
			return;
		}

		// Calcular aceleración
		let aceleracion = fuerza / masa;

		// Clasificación
		let clasificacion = '';
		if (aceleracion >= 5) {
			clasificacion = '<span class="badge bg-success">La aceleración es alta</span>';
		} else {
			clasificacion = '<span class="badge bg-warning text-dark">La aceleración es baja</span>';
		}

		resultado.className = 'alert alert-info';
		resultado.innerHTML = `
			<h5>Aceleración: <strong>${aceleracion.toFixed(2)} m/s²</strong></h5>
			<div class="mt-2">${clasificacion}</div>
		`;
	});
});