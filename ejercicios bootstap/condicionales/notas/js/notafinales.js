/**
 * de Notas Finales
 * Enunciado: Diseñar un diagrama de flujo que reciba tres notas y realice los siguientes cálculos:
 * - Calcular los porcentajes de cada nota:
 *   - Nota 1 → 20%
 *   - Nota 2 → 35%
 *   - Nota 3 → 45%
 * - Sumar los porcentajes de las notas y clasificar la nota final:
 *   - Mayor a 4.5 → Nota Superior
 *   - Entre 3.5 y 4.5 → Nota Buena
 *   - Entre 3 y 3.5 → Nota Media
 *   - Menor a 3 → Nota Mala
 */

document.addEventListener('DOMContentLoaded', function() {
    let form = document.getElementById('notasForm');
    let resultado = document.getElementById('resultado');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Obtener notas
        let nota1 = parseFloat(document.getElementById('nota1').value);
        let nota2 = parseFloat(document.getElementById('nota2').value);
        let nota3 = parseFloat(document.getElementById('nota3').value);

        // Validar
        if ([nota1, nota2, nota3].some(n => isNaN(n) || n < 0 || n > 5)) {
            resultado.className = 'alert alert-danger';
            resultado.innerHTML = 'Por favor ingrese notas válidas entre 0 y 5.';
            return;
        }

        // Calcular porcentajes
        let p1 = nota1 * 0.20;
        let p2 = nota2 * 0.35;
        let p3 = nota3 * 0.45;
        let notaFinal = p1 + p2 + p3;

        // Clasificación
        let clasificacion = '';
        if (notaFinal > 4.5) {
            clasificacion = '<span class="badge bg-success">Nota Superior</span>';
        } else if (notaFinal > 3.5) {
            clasificacion = '<span class="badge bg-primary">Nota Buena</span>';
        } else if (notaFinal >= 3) {
            clasificacion = '<span class="badge bg-warning text-dark">Nota Media</span>';
        } else {
            clasificacion = '<span class="badge bg-danger">Nota Mala</span>';
        }

        resultado.className = 'alert alert-info';
        resultado.innerHTML = `
            <ul class="mb-2">
                <li>Nota 1 (20%): <strong>${p1.toFixed(2)}</strong></li>
                <li>Nota 2 (35%): <strong>${p2.toFixed(2)}</strong></li>
                <li>Nota 3 (45%): <strong>${p3.toFixed(2)}</strong></li>
            </ul>
            <hr>
            <h5>Nota Final: <strong>${notaFinal.toFixed(2)}</strong></h5>
            <div class="mt-2">${clasificacion}</div>
        `;
    });
});