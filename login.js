const defaultButtonText = document.getElementById('defaultBtn');
const correctPasswordIcon = document.getElementById('correctBtn');

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function login() {
  console.log('Login acionado');
  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  try {
    // fetch
    const response = await fetch('http://localhost:3000/usuarios');
    if (!response.ok) throw new Error('Erro ao acessar o servidor');
    const usuarios = await response.json();

    
    const contaEncontrada = usuarios.find(
      conta => conta.usuario === usuario && conta.senha === senha
    );

    if (contaEncontrada) {
      localStorage.setItem("contaLogada", contaEncontrada.id);

      defaultButtonText.style.opacity = '0%';
      await delay(550);
      defaultButtonText.style.display = 'none';
      correctPasswordIcon.style.display = 'flex';
      await delay(400);
      correctPasswordIcon.style.opacity = '100%';

      await delay(2000);
      window.location.href = 'admin.html';
    } else {
      alert('Usuário ou senha incorretos!');
    }

  } catch (erro) {
    console.error('Erro no login:', erro);
    alert('Falha ao conectar ao servidor.');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    login();
  }
});
