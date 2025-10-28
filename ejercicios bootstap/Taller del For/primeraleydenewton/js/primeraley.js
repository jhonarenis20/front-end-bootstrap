/**Verificación de la Primera Ley de Newton
Si la fuerza neta (F) sobre un objeto es cero, este permanecerá en reposo o en
movimiento uniforme.
Instrucciones:
1. Pide al usuario n valores de fuerzas netas aplicadas.
2. Usa un ciclo "Para" para evaluar si en cada caso la fuerza neta es cero.
3. Muestra si el objeto permanece en reposo o en movimiento uniforme. */

document.addEventListener('DOMContentLoaded', function() {
	let inicioForm = document.getElementById('inicioForm');
	let fuerzasContainer = document.getElementById('fuerzasContainer');
	let inputsContainer = document.getElementById('inputsContainer');
	let fuerzasForm = document.getElementById('fuerzasForm');
	let resultados = document.getElementById('resultados');
	let resultadosTabla = document.getElementById('resultadosTabla');

	// Maneja el envío del primer formulario (cantidad de fuerzas)
	inicioForm.addEventListener('submit', function(e) {
		e.preventDefault();
		let cantidadFuerzas = parseInt(document.getElementById('cantidadFuerzas').value);
		inputsContainer.innerHTML = '';
		for(let i = 0; i < cantidadFuerzas; i++) {
			let grupoInput = document.createElement('div');
			grupoInput.className = 'mb-3';
			grupoInput.innerHTML = `
				<label for="fuerza${i}" class="form-label">Fuerza neta para el caso #${i+1} (N):</label>
				<input type="number" class="form-control" id="fuerza${i}" required step="0.01">
			`;
			inputsContainer.appendChild(grupoInput);
		}
		fuerzasContainer.style.display = 'block';
		resultados.style.display = 'none';
	});

	// Maneja el envío del formulario de fuerzas
	fuerzasForm.addEventListener('submit', function(e) {
		e.preventDefault();
		let cantidadFuerzas = parseInt(document.getElementById('cantidadFuerzas').value);
		resultadosTabla.innerHTML = '';
		for(let i = 0; i < cantidadFuerzas; i++) {
			let fuerza = parseFloat(document.getElementById(`fuerza${i}`).value);
			let estado = '';
			if (fuerza === 0) {
				estado = 'Reposo o movimiento uniforme';
			} else {
				estado = 'Cambia su estado de movimiento';
			}
			let fila = document.createElement('tr');
			fila.innerHTML = `
				<td>${i + 1}</td>
				<td>${fuerza.toFixed(2)}</td>
				<td>${estado}</td>
			`;
			resultadosTabla.appendChild(fila);
		}
		resultados.style.display = 'block';
	});
});
