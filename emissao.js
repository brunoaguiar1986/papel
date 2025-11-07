
    document.addEventListener('DOMContentLoaded', () => {
      const dados = JSON.parse(localStorage.getItem('formularioCompleto'));
      if (!dados) return;

      // preenchimento
      const map = {
        'entrada-nome': 'saida-nome',
        'entrada-n': 'saida-n',
        'entrada-turma': 'saida-turma',
        'entrada-curso': 'saida-curso',
        'entrada-data': 'saida-data',
        'entrada-horario': 'saida-horario',
        'entrada-motivo': 'saida-motivo',
        'entrada-obs': 'saida-obs',
        'entrada-encaminhado': 'saida-encaminhado',
        'entrada-atendido': 'saida-atendido',
        'entrada-autorizado': 'saida-autorizado',
        'entrada-outro-texto': 'saida-outro-texto'
      };

      for (const key in map) {
        if (dados[key]) {
          document.getElementById(map[key]).textContent = dados[key];
        }
      }

      
      const destino = dados.encaminhado || dados['encaminhado'];
      if (destino) {
        const saida = document.getElementById('saida-' + destino);
        if (saida) saida.textContent = '(X)';
      }
    });

function printPrevia() {
  const conteudo = document.getElementById("previa-papel").outerHTML;
  const links = document.querySelectorAll('link[rel="stylesheet"]');
  

  const janela = window.open('', '_blank', 'width=800,height=600');
  
  janela.document.write('<html><head><title>Impressão</title>');
  

  links.forEach(link => {
    janela.document.write(`<link rel="stylesheet" href="${link.href}">`);
  });


  const estilos = document.querySelectorAll('style');
  estilos.forEach(style => {
    janela.document.write(`<style>${style.innerHTML}</style>`);
  });

  janela.document.write('</head><body>');
  janela.document.write(conteudo);
  janela.document.write('</body></html>');
  
  janela.document.close();


  janela.onload = () => {
    janela.focus();
    janela.print();
  };
}