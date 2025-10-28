/**: Simulación de un Objeto en un Plano Inclinado
La fuerza paralela a la superficie de un plano inclinado es F_paralela = m * g * sin(θ).
Instrucciones:
1. Pide la masa del objeto y un rango de ángulos (θ).
2. Usa un ciclo "Para" para calcular la fuerza paralela en distintos ángulos
dentro del rango.
3. Muestra los resultados. */

document.addEventListener('DOMContentLoaded', function() {
	let simForm = document.getElementById('simForm');
	let resultados = document.getElementById('resultados');
	let resultadosTabla = document.getElementById('resultadosTabla');
	let g = 9.8;

	simForm.addEventListener('submit', function(e) {
		e.preventDefault();
		let masa = parseFloat(document.getElementById('masa').value);
		let angInicio = parseFloat(document.getElementById('anguloInicio').value);
		let angFin = parseFloat(document.getElementById('anguloFin').value);
		let paso = parseFloat(document.getElementById('paso').value);

		if (isNaN(masa) || masa < 0) return;
		if (isNaN(angInicio) || isNaN(angFin) || isNaN(paso) || paso <= 0) return;

		resultadosTabla.innerHTML = '';

		// Determinar dirección del paso según inicio y fin
		let increasing = angFin >= angInicio;
		if (!increasing && paso > 0) {
			// si angInicio > angFin, invertimos el signo del paso
		}

		// Usar ciclo for para iterar ángulos
		if (increasing) {
			for (let ang = angInicio; ang <= angFin + 1e-9; ang += paso) {
				let rad = ang * Math.PI / 180;
				let fParalela = masa * g * Math.sin(rad);
				let fila = document.createElement('tr');
				fila.innerHTML = `<td>${ang.toFixed(2)}</td><td>${fParalela.toFixed(4)}</td>`;
				resultadosTabla.appendChild(fila);
			}
		} else {
			for (let ang = angInicio; ang >= angFin - 1e-9; ang -= paso) {
				let rad = ang * Math.PI / 180;
				let fParalela = masa * g * Math.sin(rad);
				let fila = document.createElement('tr');
				fila.innerHTML = `<td>${ang.toFixed(2)}</td><td>${fParalela.toFixed(4)}</td>`;
				resultadosTabla.appendChild(fila);
			}
		}

		resultados.style.display = 'block';
	});
});