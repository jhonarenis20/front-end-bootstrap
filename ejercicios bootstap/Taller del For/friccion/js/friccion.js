/**Cálculo de la Fuerza de Fricción
La fuerza de fricción se calcula con la ecuación: F_fricción = μ * N, donde:
• μ es el coeficiente de fricción
• N es la normal (N = m * g)
Instrucciones:
1. Pide la masa del objeto y el coeficiente de fricción (μ).
2. Usa un ciclo "Para" para calcular la fuerza de fricción en distintos valores de
masa ingresados por el usuario.
3. Muestra los resultados.
 */

document.addEventListener('DOMContentLoaded', function() {
	let inicioForm = document.getElementById('inicioForm');
	let masasContainer = document.getElementById('masasContainer');
	let inputsContainer = document.getElementById('inputsContainer');
	let friccionForm = document.getElementById('friccionForm');
	let resultados = document.getElementById('resultados');
	let resultadosTabla = document.getElementById('resultadosTabla');

	let g = 9.8; // gravedad en m/s^2

	inicioForm.addEventListener('submit', function(e) {
		e.preventDefault();
		let cantidadMasas = parseInt(document.getElementById('cantidadMasas').value);
		let coeficiente = parseFloat(document.getElementById('coeficiente').value);

		// Validaciones básicas
		if (isNaN(cantidadMasas) || cantidadMasas < 1) return;
		if (isNaN(coeficiente) || coeficiente < 0) return;

		inputsContainer.innerHTML = '';

		// Generar campos de masa usando ciclo for
		for (let i = 0; i < cantidadMasas; i++) {
			let div = document.createElement('div');
			div.className = 'mb-3';
			div.innerHTML = `
				<label for="masa${i}" class="form-label">Masa #${i+1} (kg):</label>
				<input type="number" class="form-control" id="masa${i}" required step="0.01" min="0">
			`;
			inputsContainer.appendChild(div);
		}

		// Guardar el coeficiente en un atributo data para usarlo después
		friccionForm.dataset.coeficiente = coeficiente;

		masasContainer.style.display = 'block';
		resultados.style.display = 'none';
	});

	friccionForm.addEventListener('submit', function(e) {
		e.preventDefault();
		let cantidadMasas = parseInt(document.getElementById('cantidadMasas').value);
		let coeficiente = parseFloat(friccionForm.dataset.coeficiente);

		resultadosTabla.innerHTML = '';

		for (let i = 0; i < cantidadMasas; i++) {
			let masaInput = document.getElementById(`masa${i}`);
			let masa = parseFloat(masaInput.value);
			let normal = masa * g;
			let friccion = coeficiente * normal;

			let fila = document.createElement('tr');
			fila.innerHTML = `
				<td>${i + 1}</td>
				<td>${masa.toFixed(2)}</td>
				<td>${normal.toFixed(2)}</td>
				<td>${friccion.toFixed(2)}</td>
			`;
			resultadosTabla.appendChild(fila);
		}

		resultados.style.display = 'block';
	});
});
