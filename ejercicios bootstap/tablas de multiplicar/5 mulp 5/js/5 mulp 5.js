/**Realizarla tablas de multiplicar de 1 hasta el 5 y multiplique hasta cinco, debe Imprimir lo siguientes resultados
a.
1x1=1
1x2=2
.
.
.
5x5=25
b. Cuando los resultado sean pares debe Imprimir buzz y si son impares debe imprimir bass
c. Debe imprimir cuanto números pares e impares hay en los resultados de las multiplicaciones */
function mostrarTablas() {
    let resultadosDiv = document.getElementById('resultados');
    let resumenDiv = document.getElementById('resumen');

    let contenido = '';
    let pares = 0;
    let impares = 0;

    for (let tabla = 1; tabla <= 5; tabla++) {
        contenido += `<div class="card">
            <div class="card-header bg-info text-white">Tabla del ${tabla}</div>
            <div class="card-body">`;

        for (let i = 1; i <= 5; i++) {
            let resultado = tabla * i;
            let esPar = resultado % 2 === 0;
            if (esPar) pares++; else impares++;

            contenido += `<div class="result-line d-flex justify-content-between align-items-center">
                <div>${tabla} x ${i} = <strong>${resultado}</strong></div>
                <div><span class="${esPar ? 'badge-buzz badge px-2' : 'badge-bass badge px-2'}">${esPar ? 'buzz' : 'bass'}</span></div>
            </div>`;
        }

        contenido += `</div></div>`;
    }

    resultadosDiv.innerHTML = contenido;

    resumenDiv.innerHTML = `
        <div class="alert alert-primary">
            <h6 class="mb-2">Resumen</h6>
            <p class="mb-1">Números pares (buzz): <strong>${pares}</strong></p>
            <p class="mb-0">Números impares (bass): <strong>${impares}</strong></p>
        </div>
    `;
    resumenDiv.style.display = 'block';
}


function mostrarTablas() {
    let resultadosDiv = document.getElementById('resultados');
    let resumenDiv = document.getElementById('resumen');

    let contenido = '';
    let pares = 0;
    let impares = 0;

    for (let tabla = 1; tabla <= 5; tabla++) {
        contenido += `<div class="card">
            <div class="card-header bg-info text-white">Tabla del ${tabla}</div>
            <div class="card-body">`;

        for (let i = 1; i <= 5; i++) {
            let resultado = tabla * i;
            let esPar = resultado % 2 === 0;
            if (esPar) pares++; else impares++;

            contenido += `<div class="result-line d-flex justify-content-between align-items-center">
                <div>${tabla} x ${i} = <strong>${resultado}</strong></div>
                <div><span class="${esPar ? 'badge-buzz badge px-2' : 'badge-bass badge px-2'}">${esPar ? 'buzz' : 'bass'}</span></div>
            </div>`;
        }

        contenido += `</div></div>`;
    }

    resultadosDiv.innerHTML = contenido;

    resumenDiv.innerHTML = `
        <div class="alert alert-primary">
            <h6 class="mb-2">Resumen</h6>
            <p class="mb-1">Números pares (buzz): <strong>${pares}</strong></p>
            <p class="mb-0">Números impares (bass): <strong>${impares}</strong></p>
        </div>
    `;
    resumenDiv.style.display = 'block';
}