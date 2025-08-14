document.getElementById('errorForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const vv = parseFloat(document.getElementById('vv').value);
    const va = parseFloat(document.getElementById('va').value);
    const cs = parseInt(document.getElementById('cs').value);

    if (isNaN(vv) || isNaN(va) || isNaN(cs) || cs <= 0) {
        alert("Por favor, ingresa valores válidos y un número de cifras significativas mayor que 0.");
        return;
    }

    if (vv === 0) {
        alert("El valor verdadero no puede ser cero para calcular el error relativo.");
        return;
    }

    // Cálculos
    const et = vv - va;
    const er = et / vv;
    const erp = er * 100;

    // Función para limitar a cifras significativas (devuelve string)
    const sigFig = (num, sig) => num.toPrecision(sig);

    // Mostrar resultados (manteniendo notación científica si es necesario)
    document.getElementById('resultadoEt').textContent =
        `Error total o absoluto: ${sigFig(et, cs)}`;
    document.getElementById('resultadoEr').textContent =
        `Error relativo: ${sigFig(er, cs)}`;
    document.getElementById('resultadoErp').textContent =
        `Error relativo porcentual: ${sigFig(erp, cs)} %`;

    document.getElementById('resultados').style.display = 'block';
});
