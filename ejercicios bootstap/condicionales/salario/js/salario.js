/**Cálculo de Salario Neto con Deducciones
Enunciado: Diseñar un diagrama de flujo que calcule el salario total de una persona,
aplicando las siguientes reglas:
- Si el salario es menor a dos salarios mínimos, sumar el subsidio de transporte de $114,000.
- Aplicar los siguientes descuentos:
- Salud = salario × 0.12
- Pensión = salario × 0.16
- ARL = salario × 0.052
- Si el salario es mayor a cuatro salarios mínimos, restar una retención del 0.04.
- Calcular e imprimir el total a pagar después de los descuentos.
autor: Meller Garnica
fecha: 18/10/2025 */

// Constantes
let SALARIO_MINIMO = 1300000; // Valor del salario mínimo 2025
let SUBSIDIO_TRANSPORTE = 114000;

// Porcentajes de deducciones
let PORCENTAJE_SALUD = 0.12;
let PORCENTAJE_PENSION = 0.16;
let PORCENTAJE_ARL = 0.052;
let PORCENTAJE_RETENCION = 0.04;

// Función para formatear números como moneda colombiana
let formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(value);
};

// Función principal para calcular el salario
document.getElementById('salaryForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener el salario bruto
    let salarioBruto = parseFloat(document.getElementById('salarioBruto').value);

    if (isNaN(salarioBruto) || salarioBruto <= 0) {
        alert('Por favor ingrese un salario válido');
        return;
    }

    // Calcular deducciones
    let deduccionSalud = salarioBruto * PORCENTAJE_SALUD;
    let deduccionPension = salarioBruto * PORCENTAJE_PENSION;
    let deduccionARL = salarioBruto * PORCENTAJE_ARL;

    // Mostrar deducciones
    document.getElementById('saludDeduction').textContent = formatCurrency(deduccionSalud);
    document.getElementById('pensionDeduction').textContent = formatCurrency(deduccionPension);
    document.getElementById('arlDeduction').textContent = formatCurrency(deduccionARL);

    // Calcular subsidio de transporte (si aplica)
    let subsidioTransporte = 0;
    if (salarioBruto < (SALARIO_MINIMO * 2)) {
        subsidioTransporte = SUBSIDIO_TRANSPORTE;
    }
    document.getElementById('subsidioTransporte').textContent = formatCurrency(subsidioTransporte);

    // Calcular retención (si aplica)
    let retencion = 0;
    if (salarioBruto > (SALARIO_MINIMO * 4)) {
        retencion = salarioBruto * PORCENTAJE_RETENCION;
    }
    document.getElementById('retencion').textContent = formatCurrency(retencion);

    // Calcular salario neto
    let salarioNeto = salarioBruto
        + subsidioTransporte
        - deduccionSalud
        - deduccionPension
        - deduccionARL
        - retencion;

    // Mostrar salario neto
    document.getElementById('salarioNeto').textContent = formatCurrency(salarioNeto);
});
