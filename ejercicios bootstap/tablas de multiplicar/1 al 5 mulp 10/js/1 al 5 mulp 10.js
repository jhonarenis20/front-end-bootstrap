/**Realizar un diagrama que imprima las tablas de multiplicar de 1 al 5 con multiplicador hasta 10, pero debe imprimir del resultado de la multiplicación cuáles son números pares e impares y contar cuántos números pares e impares hay. */
function mostrarTablas() {
    let resultadosDiv = document.getElementById('resultados');
    let conteoDiv = document.getElementById('conteo');
    let contenido = '';
    let pares = 0;
    let impares = 0;

    for(let tabla = 1; tabla <= 5; tabla++) {
        contenido += `<div class="card mb-3">
            <div class="card-header bg-info text-white">
                Tabla del ${tabla}
            </div>
            <div class="card-body">`;

        for(let i = 1; i <= 10; i++) {
            let resultado = tabla * i;
            let esPar = resultado % 2 === 0;
            if(esPar) pares++;
            else impares++;

            contenido += `<div class="row">
                <div class="col">
                    ${tabla} x ${i} = ${resultado}
                    <span class="badge ${esPar ? 'bg-success' : 'bg-warning'} ms-2">
                        ${esPar ? 'Par' : 'Impar'}
                    </span>
                </div>
            </div>`;
        }

        contenido += `</div></div>`;
    }

    resultadosDiv.innerHTML = contenido;
    conteoDiv.innerHTML = `
        <h5>Resumen:</h5>
        <p>Números pares encontrados: ${pares}</p>
        <p>Números impares encontrados: ${impares}</p>
    `;
    conteoDiv.style.display = 'block';
}