const form = document.getElementById('errorForm');
    const resultadosDiv = document.getElementById('resultados');
    const resultadoEt = document.getElementById('resultadoEt');
    const resultadoEr = document.getElementById('resultadoEr');
    const resultadoErp = document.getElementById('resultadoErp');

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      const vv = parseFloat(document.getElementById('vv').value);
      const va = parseFloat(document.getElementById('va').value);

      const et = vv - va;
      const er = et / vv;
      const erp = er * 100;

      resultadoEt.textContent = 'Error total o absoluto: ' + et.toFixed(6);
      resultadoEr.textContent = 'Error relativo: ' + er.toFixed(6);
      resultadoErp.textContent = 'Error relativo porcentual: ' + erp.toFixed(4) + '%';

      resultadosDiv.style.display = 'block';
    });