/** El peso de un objeto depende de la gravedad en cada planeta.
Instrucciones:
1. Pide la masa del objeto.
2. Usa un ciclo "Para" para calcular el peso (P = m * g) en varios planetas con las
siguientes gravedades:
o Tierra (9.8 m/s²)
o Marte (3.7 m/s²)
o Júpiter (24.8 m/s²)
o Luna (1.6 m/s²)
3. Muestra los pesos calculados.
autor: Meller Garnica
Fecha: 17/10/2025 */

document.addEventListener('DOMContentLoaded', function() {
    // Definir los planetas y sus gravedades
    let cuerposCelestes = [
        { nombre: "Tierra", gravedad: 9.8 },
        { nombre: "Marte", gravedad: 3.7 },
        { nombre: "Júpiter", gravedad: 24.8 },
        { nombre: "Luna", gravedad: 1.6 }
    ];

    let formulario = document.getElementById('pesoForm');
    let resultadosTabla = document.getElementById('resultadosTabla');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener la masa ingresada
        let masa = parseFloat(document.getElementById('masa').value);
        
        // Limpiar resultados anteriores
        resultadosTabla.innerHTML = '';

        // Usar ciclo for para calcular el peso en cada planeta
        for(let i = 0; i < cuerposCelestes.length; i++) {
            let peso = masa * cuerposCelestes[i].gravedad;
            
            // Crear fila de resultado
            let fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${cuerposCelestes[i].nombre}</td>
                <td>${peso.toFixed(2)} N</td>
            `;
            resultadosTabla.appendChild(fila);
        }
    });
});
