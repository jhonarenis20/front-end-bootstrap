document.getElementById('newtonForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener valores del formulario
    let masa = parseFloat(document.getElementById('masa').value);
    let aceleracion = parseFloat(document.getElementById('aceleracion').value);
    let tiempo = parseFloat(document.getElementById('tiempo').value);

    // Calcular fuerza neta (F = ma)
    let fuerzaNeta = masa * aceleracion;

    // Calcular velocidad final (v = a * t) usando while
    let velocidadFinal = 0;
    let contador = 0;
    while (contador < tiempo) {
        velocidadFinal += aceleracion;
        contador++;
    }

    // Calcular distancia recorrida (d = 1/2 * a * t^2) usando while
    let distancia = 0;
    contador = 0;
    let velocidadInstantanea = 0;
    while (contador < tiempo) {
        velocidadInstantanea += aceleracion; // La velocidad aumenta con la aceleración
        distancia += velocidadInstantanea; // La distancia aumenta con la velocidad instantánea
        contador++;
    }

    // Mostrar resultados
    document.getElementById('fuerzaNeta').textContent = fuerzaNeta.toFixed(2);
    document.getElementById('velocidadFinal').textContent = velocidadFinal.toFixed(2);
    document.getElementById('distancia').textContent = distancia.toFixed(2);

    // Mostrar la sección de resultados
    document.getElementById('resultados').style.display = 'block';
});
