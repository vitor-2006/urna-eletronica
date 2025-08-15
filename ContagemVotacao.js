const { askQuestion } = require("./readline");
const data = require('./array'); // Import the entire object

async function registroVoto() {
    // This loop allows editing multiple contacts.
    while (true) {
        if (data.candidatos.length === 0 || data.voterid.length === 0) {
            console.log('Candidatos/votos insuficientes!');
            // Exits the function to return to the main menu.
            return;
        }

        let eleito = 0;
        let candidatoVencedor = null; // Store the winning candidate object

        console.log('====Eleição====');
        console.log(`Votos brancos: ${data.branco} \nVotos nulo: ${data.nulo} \n`);

        data.candidatos.forEach((candidato) => {
            console.log(`ID: ${candidato.id} \nNome: ${candidato.nome} \nPartido: ${candidato.partido} \nNúmero: ${candidato.num} \nVotos: ${candidato.cont}`);
            if (data.votoTotal > 0) { // Avoid division by zero
                const porcentagem = (candidato.cont / data.votoTotal) * 100;
                console.log(`Porcentagem: ${porcentagem.toFixed(2)}%`);
            }
            console.log('');
            
            if (candidato.cont > eleito) {
                eleito = candidato.cont;
                candidatoVencedor = candidato; // Store the winning candidate object
            }
        });

        // Check for a winner before trying to print details
        if (candidatoVencedor) {
            console.log(`Candidato ${candidatoVencedor.nome} do partido ${candidatoVencedor.partido} ganhou a eleição com ${candidatoVencedor.cont} votos!`);
        } else {
            console.log('Nenhum candidato recebeu votos.');
        }

        break;
    }
}

module.exports = registroVoto;