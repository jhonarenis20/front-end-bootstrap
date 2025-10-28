/**Realizar un diagrama que me realiza las tablas de multiplicar del 2 hasta la tabla del 12 con multiplicador hasta 10, debe imprimir lo siguiente:
Cuantos resultados están entre 10 y 20
Cuantos son están entre 20 y 50
Cuantos son mayores de 50 */

function mostrarTablas() {
    let resultadosDiv = document.getElementById('resultados');
    let resumenDiv = document.getElementById('resumen');
    let contenido = '';
    let entre10_20 = 0;
    let entre20_50 = 0;
    let mayores50 = 0;

    for (let tabla = 2; tabla <= 12; tabla++) {
        contenido += `<div class="card mb-3">
            <div class="card-header bg-info text-white">Tabla del ${tabla}</div>
            <div class="card-body">`;

        for (let i = 1; i <= 10; i++) {
            let resultado = tabla * i;

            if (resultado >= 10 && resultado <= 20) entre10_20++;
            else if (resultado > 20 && resultado <= 50) entre20_50++;
            else if (resultado > 50) mayores50++;

            contenido += `<div class="row">
                <div class="col">
                    ${tabla} x ${i} = ${resultado}
                </div>
            </div>`;
        }

        contenido += `</div></div>`;
    }

    resultadosDiv.innerHTML = contenido;

    resumenDiv.innerHTML = `
        <div class="alert alert-primary">
            <h5 class="mb-2">Resumen de rangos</h5>
            <p class="mb-1">Resultados entre 10 y 20: <strong>${entre10_20}</strong></p>
            <p class="mb-1">Resultados entre 21 y 50: <strong>${entre20_50}</strong></p>
            <p class="mb-0">Resultados mayores de 50: <strong>${mayores50}</strong></p>
        </div>
    `;
    resumenDiv.style.display = 'block';
}