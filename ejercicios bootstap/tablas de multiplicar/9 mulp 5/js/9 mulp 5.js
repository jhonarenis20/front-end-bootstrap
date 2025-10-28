/** Realizar la tabla del 9 que multiplique hasta 5 y de los resultados
    imprimir cuáles son pares y cuáles impares, además un resumen. */
function mostrarTabla() {
    let resultadosDiv = document.getElementById('resultados');
    let resumenDiv = document.getElementById('resumen');

    let html = `<div class="card mb-2"><div class="card-body">`;
    let pares = [];
    let impares = [];

    for (let i = 1; i <= 5; i++) {
        let resultado = 9 * i;
        let esPar = resultado % 2 === 0;
        if (esPar) pares.push(resultado); else impares.push(resultado);

        html += `
            <div class="d-flex justify-content-between align-items-center result-line">
                <div>9 x ${i} = <strong>${resultado}</strong></div>
                <div><span class="badge ${esPar ? 'bg-success' : 'bg-warning'}">${esPar ? 'Par' : 'Impar'}</span></div>
            </div>`;
    }

    html += `</div></div>`;
    resultadosDiv.innerHTML = html;

    resumenDiv.innerHTML = `
        <div class="card">
            <div class="card-body">
                <h6 class="card-title">Resumen</h6>
                <p class="mb-1">Pares (${pares.length}): ${pares.length ? pares.join(', ') : '—'}</p>
                <p class="mb-0">Impares (${impares.length}): ${impares.length ? impares.join(', ') : '—'}</p>
            </div>
        </div>
    `;
    resumenDiv.style.display = 'block';
}