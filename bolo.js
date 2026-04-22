function carregar() {
    fetch ('dados.json')
    .then(response => response.json())
    .then(lolo => {
        document.getElementById('Destino').innerText =
        'Nome: ' + lolo.nome + 'Idade: ' + lolo.idade + 'Cidade: ' + lolo.cidade;
    })
}