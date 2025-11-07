const apiUrl = "http://localhost:3000/atrasos";
const listaDiv = document.getElementById("listaAtrasos");

// Carrega todos os registros
async function carregarEncaminhamentos() {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error("Erro ao buscar dados");
    const dados = await res.json();
    exibirTabela(dados);
  } catch (err) {
    console.error("Erro:", err);
  }
}

// Exibe dados em uma tabela
function exibirTabela(lista) {
  listaDiv.innerHTML = "";

  if (lista.length === 0) {
    listaDiv.innerHTML = "<p>Nenhum registro encontrado.</p>";
    return;
  }

  const tabela = document.createElement("table");
  tabela.classList.add("tabela-encaminhamentos");

  // Cabeçalho
  tabela.innerHTML = `
    <thead>
      <tr>
        <th>Aluno</th>
        <th>N°</th>
        <th>Turma</th>
        <th>Curso</th>
        <th>Data</th>
        <th>Horário</th>
        <th>Encaminhado a</th>
        <th>Motivo</th>
        <th>Observação</th>
        <th>Autorizado por</th>
        <th>Professor</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const corpo = tabela.querySelector("tbody");

  lista.forEach(item => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${item["entrada-nome"] || "-"}</td>
      <td>${item["entrada-n"] || "-"}</td>
      <td>${item["entrada-turma"] || "-"}</td>
      <td>${item["entrada-curso"] || "-"}</td>
      <td>${item["entrada-data"] || "-"}</td>
      <td>${item["entrada-horario"] || "-"}</td>
      <td>${item["encaminhado"] || "-"}</td>
      <td>${item["entrada-motivo"] || "-"}</td>
      <td>${item["entrada-obs"] || "-"}</td>
      <td>${item["entrada-encaminhado"] || "-"}</td>
      <td>${item["entrada-atendido"] || "-"}</td>
    `;
    corpo.appendChild(linha);
  });

  listaDiv.appendChild(tabela);
}

// Filtra registros por data
async function filtrarPorData() {
  const filtroInput = document.getElementById("filtroData");
  const dataSelecionada = filtroInput.value;

  if (!dataSelecionada) {
    alert("Selecione uma data para filtrar.");
    return;
  }

  const partes = dataSelecionada.split("-");
  const dataFormatada = `${partes[2]}/${partes[1]}/${partes[0]}`;

  try {
    const res = await fetch(apiUrl);
    const lista = await res.json();
    const filtrados = lista.filter(a => a["entrada-data"] === dataFormatada);
    exibirTabela(filtrados);
  } catch (err) {
    console.error("Erro no filtro:", err);
  }
}

document.getElementById("btnFiltrar").addEventListener("click", filtrarPorData);
carregarEncaminhamentos();


function carregarAtrasos(){
  location.reload();
}