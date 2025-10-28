/**Realizar la tabla de multiplicar del 5 que multiplique hasta 5 y debe Imprimir los siguientes resultados
5 x 1 = 5
5x 2 =10
5 x 3 = 15
5x 4 = 20
5 x 5 = 25 */
function mostrarTabla() {
    let resultado = document.getElementById('resultado');
    let tabla = '';

    for(let i = 1; i <= 5; i++) {
        tabla += `5 x ${i} = ${5 * i}<br>`;
    }

    resultado.innerHTML = tabla;
    resultado.style.display = 'block';
}