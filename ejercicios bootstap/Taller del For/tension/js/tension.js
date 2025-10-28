document.addEventListener("DOMContentLoaded", function() {
    let form = document.getElementById("tensionForm");
    let resultsDiv = document.getElementById("results");
    let massInputsDiv = document.getElementById("massInputs");
    let calculateBtn = document.getElementById("calculateBtn");

    // Generar campos de entrada cuando cambie el número de objetos
    document.getElementById("numObjects").addEventListener("change", function() {
        let n = parseInt(this.value);
        massInputsDiv.innerHTML = ""; // Limpiar campos anteriores
        
        for (let i = 0; i < n; i++) {
            massInputsDiv.innerHTML += `
                <div class="form-group">
                    <label for="mass${i}">Masa del objeto ${i + 1} (kg):</label>
                    <input type="number" step="0.01" class="form-control" id="mass${i}" required>
                </div>`;
        }
    });

    // Manejar el cálculo cuando se hace clic en el botón
    calculateBtn.addEventListener("click", function() {
        resultsDiv.innerHTML = ""; // Limpiar resultados anteriores
        let n = parseInt(document.getElementById("numObjects").value);
        let g = 9.81; // Aceleración debido a la gravedad en m/s²

        for (let i = 0; i < n; i++) {
            let massInput = document.getElementById(`mass${i}`);
            if (massInput && massInput.value) {
                let mass = parseFloat(massInput.value);
                let tension = mass * g;
                resultsDiv.innerHTML += `<p>Tensión para objeto ${i + 1} (masa: ${mass} kg): ${tension.toFixed(2)} N</p>`;
            }
        }
    });
});