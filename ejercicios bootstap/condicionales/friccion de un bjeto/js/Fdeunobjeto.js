/**
 * Cálculo de la Fricción de un Objeto sobre una Superficie
 * Enunciado: Diseñar un diagrama de flujo que calcule la fuerza de fricción entre un objeto y la superficie sobre la que se mueve.
 * • Pedir al usuario:
 *   o Masa del objeto (kg)
 *   o Coeficiente de fricción (μ)
 *   o Aceleración gravitacional (g)
 * • Calcular la fuerza normal y la fuerza de fricción:
 *   Fórmula: F_friccion = μ * m * g
 * • Si la fuerza de fricción es mayor a 50N, indicar que la fricción es alta.
 * • Si es menor a 50N, indicar que la fricción es baja.
 */

document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('friccionForm');
	let resultado = document.getElementById('resultado');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener valores
		let masa = parseFloat(document.getElementById('masa').value);
		let mu = parseFloat(document.getElementById('coeficiente').value);
		let g = parseFloat(document.getElementById('gravedad').value);

		// Validar
		if (isNaN(masa) || masa < 0 || isNaN(mu) || mu < 0 || isNaN(g) || g < 0) {
			resultado.className = 'alert alert-danger';
			resultado.innerHTML = 'Por favor ingrese valores válidos para todos los campos.';
			return;
		}

		// Calcular fuerza normal y fricción
		let fuerzaNormal = masa * g;
		let fuerzaFriccion = mu * fuerzaNormal;

		// Clasificación
		let clasificacion = '';
		if (fuerzaFriccion > 50) {
			clasificacion = '<span class="badge bg-success">La fricción es alta</span>';
		} else {
			clasificacion = '<span class="badge bg-warning text-dark">La fricción es baja</span>';
		}

		resultado.className = 'alert alert-info';
		resultado.innerHTML = `
			<ul class="mb-2">
				<li>Fuerza normal: <strong>${fuerzaNormal.toFixed(2)} N</strong></li>
				<li>Fuerza de fricción: <strong>${fuerzaFriccion.toFixed(2)} N</strong></li>
			</ul>
			<hr>
			<div class="mt-2">${clasificacion}</div>
		`;
	});
});