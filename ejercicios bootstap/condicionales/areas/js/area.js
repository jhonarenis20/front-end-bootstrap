/**
 * 1. Comparación de Áreas de Tres Cuadrados
 * Enunciado: Realizar un diagrama de flujo que calcule el área de tres cuadrados dados sus lados y luego:
 * - Determine si todas las áreas son iguales.
 * - Identifique cuál área es mayor en caso de que sean diferentes.
 * Fórmula: Área = lado²
 * autor: Meller Garnica
 * fecha: 18/10/2025
 */

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
	let form = document.getElementById('areaForm');
	form.addEventListener('submit', function(e) {
		e.preventDefault();
		// Obtener valores de los lados
		let lado1 = parseFloat(document.getElementById('lado1').value);
		let lado2 = parseFloat(document.getElementById('lado2').value);
		let lado3 = parseFloat(document.getElementById('lado3').value);

		// Validar
		if ([lado1, lado2, lado3].some(l => isNaN(l) || l <= 0)) {
			alert('Por favor ingrese valores válidos y mayores a cero para todos los lados.');
			return;
		}

		// Calcular áreas
		let area1 = lado1 * lado1;
		let area2 = lado2 * lado2;
		let area3 = lado3 * lado3;

		// Mostrar áreas
		document.getElementById('area1').textContent = area1;
		document.getElementById('area2').textContent = area2;
		document.getElementById('area3').textContent = area3;

		// Comparar áreas
		let comparacion = '';
		if (area1 === area2 && area2 === area3) {
			comparacion = '<span class="badge bg-success">Todas las áreas son iguales.</span>';
		} else {
			// Encontrar el mayor
			let maxArea = Math.max(area1, area2, area3);
			let mayores = [];
			if (area1 === maxArea) mayores.push('Cuadrado 1');
			if (area2 === maxArea) mayores.push('Cuadrado 2');
			if (area3 === maxArea) mayores.push('Cuadrado 3');
			comparacion = '<span class="badge bg-warning text-dark">Área mayor: ' + mayores.join(' y ') + ' (' + maxArea + ')</span>';
		}
		document.getElementById('comparacion').innerHTML = comparacion;
	});
});