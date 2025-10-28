/**Cálculo de la Fuerza Resultante (Segunda Ley de Newton)
Un objeto de masa m kg se mueve con una aceleración de a m/s². Usa la Segunda
Ley de Newton para calcular la fuerza resultante (F = m * a).
Instrucciones:
1. Solicita al usuario la cantidad de cálculos a realizar.
2. Usa un ciclo "Para" para ingresar valores de masa y aceleración y calcular la
fuerza en cada iteración.
3. Muestra el resultado de cada cálculo
 */

document.addEventListener('DOMContentLoaded', function() {
    let inicioForm = document.getElementById('inicioForm');
    let calculosContainer = document.getElementById('calculosContainer');
    let inputsContainer = document.getElementById('inputsContainer');
    let fuerzaForm = document.getElementById('fuerzaForm');
    let resultados = document.getElementById('resultados');
    let resultadosTabla = document.getElementById('resultadosTabla');

    // Maneja el envío del primer formulario (cantidad de cálculos)
    inicioForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let cantidadCalculos = parseInt(document.getElementById('cantidadCalculos').value);
        
        // Limpia el contenedor de inputs
        inputsContainer.innerHTML = '';
        
        // Usa un ciclo for para crear los campos de entrada
        for(let i = 0; i < cantidadCalculos; i++) {
            let grupoInputs = document.createElement('div');
            grupoInputs.className = 'border p-3 mb-3 rounded';
            grupoInputs.innerHTML = `
                <h5 class="mb-3">Cálculo #${i + 1}</h5>
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label for="masa${i}" class="form-label">Masa (kg)</label>
                        <input type="number" class="form-control" id="masa${i}" required step="0.01">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label for="aceleracion${i}" class="form-label">Aceleración (m/s²)</label>
                        <input type="number" class="form-control" id="aceleracion${i}" required step="0.01">
                    </div>
                </div>
            `;
            inputsContainer.appendChild(grupoInputs);
        }
        
        // Muestra el contenedor de cálculos
        calculosContainer.style.display = 'block';
        resultados.style.display = 'none';
    });

    // Maneja el envío del formulario de cálculos
    fuerzaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let cantidadCalculos = parseInt(document.getElementById('cantidadCalculos').value);
        
        // Limpia la tabla de resultados
        resultadosTabla.innerHTML = '';
        
        // Usa un ciclo for para realizar los cálculos
        for(let i = 0; i < cantidadCalculos; i++) {
            let masa = parseFloat(document.getElementById(`masa${i}`).value);
            let aceleracion = parseFloat(document.getElementById(`aceleracion${i}`).value);
            let fuerza = masa * aceleracion;
            
            // Crea una nueva fila en la tabla
            let fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${i + 1}</td>
                <td>${masa.toFixed(2)}</td>
                <td>${aceleracion.toFixed(2)}</td>
                <td>${fuerza.toFixed(2)}</td>
            `;
            resultadosTabla.appendChild(fila);
        }
        
        // Muestra los resultados
        resultados.style.display = 'block';
    });
});