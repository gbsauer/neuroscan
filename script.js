document.getElementById('toggle-mode').addEventListener('click', () => {
  document.body.classList.toggle('light');
});

function simularDiagnostico() {
  const entrada = document.getElementById('input-sintomas').value.toLowerCase();
  const saida = document.getElementById('resultado-diagnostico');

  if (!entrada.trim()) {
    saida.innerHTML = '<p style="color: red;">Descreva os sintomas para continuar.</p>';
    return;
  }

  let resposta = "";

  if (entrada.includes('memória') || entrada.includes('confusão')) {
    resposta = "Possível indício de Alzheimer leve. Recomenda-se ressonância e avaliação clínica.";
  } else if (entrada.includes('tremores') || entrada.includes('lento')) {
    resposta = "Sinais podem indicar Parkinson inicial. Avaliação neurológica sugerida.";
  } else if (entrada.includes('dor') || entrada.includes('formigamento')) {
    resposta = "Pode estar relacionado a lesões ou AVC. Procure pronto atendimento.";
  } else {
    resposta = "Sintomas não identificados com alta confiança. Reavalie ou consulte um especialista.";
  }

  saida.innerHTML = `<p><strong>Resultado IA:</strong> ${resposta}</p>`;
}
