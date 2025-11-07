document.addEventListener('DOMContentLoaded', () => {

  const campoData = document.getElementById('entrada-data');
  const campoHora = document.getElementById('entrada-horario');
  const agora = new Date();
  campoData.value = agora.toLocaleDateString('pt-BR');
  campoHora.value = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });


  async function salvarDados() {
    const campos = document.querySelectorAll('#formulario-senai input, #formulario-senai textarea');
    const dadosForm = {};

    campos.forEach(campo => {
      if (campo.type === 'radio') {
        if (campo.checked) dadosForm['encaminhado'] = campo.value;
      } else {
        dadosForm[campo.id] = campo.value || 'Não informado';
      }
    });


    localStorage.setItem('formularioCompleto', JSON.stringify(dadosForm));


    try {
      const resposta = await fetch('http://localhost:3000/atrasos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosForm)
      });

      if (!resposta.ok) console.error('Erro ao salvar no JSON Server');
    } catch (e) {
      console.error('Erro na requisição:', e);
    }
  }


  window.finish = async function (event) {
    event?.preventDefault();
    await salvarDados();
    window.location.href = 'emissao.html';
  };
});
