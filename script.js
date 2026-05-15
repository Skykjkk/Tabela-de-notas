let listaAlunos = [];
let graficoInstancia = null;

function adicionarAluno() {
    const nome = document.getElementById('nome').value;
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    const n3 = parseFloat(document.getElementById('n3').value);
    const n4 = parseFloat(document.getElementById('n4').value);

    if (!nome || isNaN(n1)) return alert("Preencha tudo, corretamente! 🎀");

    const media = (n1 + n2 + n3 + n4) / 4;
    let situacao = media >= 7 ? "Aprovada(o) ✨" : (media >= 5 ? "Recuperação 🙀" : "Reprovada(o) 💔");
    let classeCss = media >= 7 ? "aprovado" : (media >= 5 ? "recuperacao" : "reprovado");

    listaAlunos.push({ nome, media });

    const tbody = document.querySelector('#tabelaAlunos tbody');
    tbody.innerHTML += `
        <tr>
            <td>${nome}</td>
            <td>${n1} · ${n2} · ${n3} · ${n4}</td>
            <td>${media.toFixed(1)}</td>
            <td class="${classeCss}">${situacao}</td>
        </tr>
    `;

    document.getElementById('formAluno').reset();
}

function gerarGrafico() {
    const ctx = document.getElementById('meuGrafico').getContext('2d');
    if (graficoInstancia) graficoInstancia.destroy();

    graficoInstancia = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: listaAlunos.map(a => a.nome),
            datasets: [{
                label: 'Média das Dolls',
                data: listaAlunos.map(a => a.media),
                backgroundColor: '#ffccd5',
                borderColor: '#ff85a1',
                borderWidth: 2,
                borderRadius: 15
            }]
        },
        options: {
            scales: { y: { beginAtZero: true, max: 10 } }
        }
    });
}