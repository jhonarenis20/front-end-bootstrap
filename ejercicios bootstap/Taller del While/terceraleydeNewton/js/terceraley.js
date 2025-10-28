// Lógica para la tercera ley de Newton usando ciclo while
document.addEventListener('DOMContentLoaded', function () {
	let setupForm = document.getElementById('setupForm');
	let numForcesInput = document.getElementById('numForces');
	let fieldsContainer = document.getElementById('fieldsContainer');
	let calculateBtn = document.getElementById('calculateBtn');
	let resetBtn = document.getElementById('resetBtn');
	let results = document.getElementById('results');

	function clearFields() {
		fieldsContainer.innerHTML = '';
		results.innerHTML = '';
		calculateBtn.disabled = true;
	}

	setupForm.addEventListener('submit', function (e) {
		e.preventDefault();
		let n = parseInt(numForcesInput.value, 10);
		if (!n || n < 1) return;
		generateFields(n);
	});

	resetBtn.addEventListener('click', function () {
		numForcesInput.value = 2;
		clearFields();
	});

	function generateFields(n) {
		clearFields();
		let container = document.createElement('div');
		container.className = 'card p-3 mb-3';

		let i = 1;
		while (i <= n) {
			let row = document.createElement('div');
			row.className = 'mb-3';

			let label = document.createElement('label');
			label.className = 'form-label';
			label.textContent = `Fuerza ${i} (N)`;

			let input = document.createElement('input');
			input.type = 'number';
			input.step = 'any';
			input.className = 'form-control force-input';
			input.placeholder = 'ej: 12.5';
			input.required = true;

			// select dirección (x o y) y signo
			let dirSelect = document.createElement('select');
			dirSelect.className = 'form-select mt-2';
			let optX = document.createElement('option'); optX.value = 'x'; optX.text = 'Eje X';
			let optY = document.createElement('option'); optY.value = 'y'; optY.text = 'Eje Y';
			dirSelect.appendChild(optX); dirSelect.appendChild(optY);

			row.appendChild(label);
			row.appendChild(input);
			row.appendChild(dirSelect);
			container.appendChild(row);

			i++;
		}

		fieldsContainer.appendChild(container);
		calculateBtn.disabled = false;
	}

	calculateBtn.addEventListener('click', function () {
		// Recolectar fuerzas
		let inputs = fieldsContainer.querySelectorAll('.force-input');
		if (inputs.length === 0) return;

		let dirs = fieldsContainer.querySelectorAll('select');
		let forces = [];

		let idx = 0;
		while (idx < inputs.length) {
			let val = parseFloat(inputs[idx].value);
			let dir = dirs[idx].value || 'x';
			if (Number.isNaN(val)) {
				alert('Por favor completa todos los valores de fuerza.');
				return;
			}
			forces.push({ value: val, dir });
			idx++;
		}

		// Sumar componentes por eje
		let sumX = 0;
		let sumY = 0;
		let j = 0;
		while (j < forces.length) {
			let f = forces[j];
			if (f.dir === 'x') sumX += f.value;
			else sumY += f.value;
			j++;
		}

		// La reacción neta será igual y opuesta a la suma vectorial
		let reaction = { x: -sumX, y: -sumY };

		// Mostrar resultados y pares acción-reacción (cada fuerza → reacción correspondiente)
		results.innerHTML = '';

		let header = document.createElement('h4');
		header.textContent = 'Resultados';
		results.appendChild(header);

		let summary = document.createElement('p');
		summary.className = 'small-muted';
		summary.textContent = `Suma de fuerzas: X = ${sumX.toFixed(3)} N, Y = ${sumY.toFixed(3)} N`;
		results.appendChild(summary);

		let reactionCard = document.createElement('div');
		reactionCard.className = 'card p-3 mb-3';
		reactionCard.innerHTML = `<strong>Fuerza de reacción (resultante):</strong>
			<div class="mt-2">X = ${reaction.x.toFixed(3)} N</div>
			<div>Y = ${reaction.y.toFixed(3)} N</div>`;
		results.appendChild(reactionCard);

		// Mostrar pares acción–reacción: para cada fuerza, la reacción local es igual y opuesta
		let pairsHeader = document.createElement('h5');
		pairsHeader.textContent = 'Pares acción - reacción (cada fuerza)';
		results.appendChild(pairsHeader);

		let k = 0;
		while (k < forces.length) {
			let f = forces[k];
			let item = document.createElement('div');
			item.className = 'result-item';
			let rx = (f.dir === 'x') ? -f.value : 0;
			let ry = (f.dir === 'y') ? -f.value : 0;
			item.innerHTML = `<strong>Fuerza ${k+1}:</strong> ${f.value} N en ${f.dir.toUpperCase()} &nbsp;→&nbsp; <strong>Reacción:</strong> ${rx} N (X), ${ry} N (Y)`;
			results.appendChild(item);
			k++;
		}
	});
});
