const { askQuestion } = require("./readline");
const data = require('./array'); // Import the entire object

async function contagemVotacao() {
    let resposta = 's';

    while (resposta.toLowerCase() === 's') {
        let votoid = await askQuestion('Digite o seu id: ');
        while (data.voterid.includes(votoid)) { // Access voterid from the imported object
            console.log('id já utilizado! Tente novamente.');
            votoid = await askQuestion('Digite um novo id: ');
        }
        data.voterid.push(votoid); // Access voterid from the imported object
        let voto = await askQuestion('digite o seu voto(digite "0" para o voto ser branco): ');
        voto = parseInt(voto);
        if (data.candidatos.some(candidato => candidato.num === voto)) { // Access candidatos from the imported object
            const index = data.candidatos.findIndex(candidato => candidato.num === voto); // Access candidatos from the imported object
            data.candidatos[index].cont++; // Access candidatos from the imported object
        } else if (voto === 0) {
            data.branco++; // Access branco from the imported object
        } else {
            data.nulo++; // Access nulo from the imported object
        }
        data.votoTotal++; // Access votoTotal from the imported object

        resposta = await askQuestion('Deseja realizar outro voto? (s/n): ');
    }
    return;
}

module.exports = contagemVotacao;