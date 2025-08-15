let { candidatos } = require('./array');
const {rl, askQuestion} = require('./readline')

async function cadastroCandidato() {
    let resposta = 's';

    // We use a 'while' loop to let the user add multiple games.
    while (resposta.toLowerCase() === 's') {

        let nome = await askQuestion('Digite o nome do candidato: ');
        let partido = await askQuestion('Digite a sigla do seu partido: ')
        partido = partido.toUpperCase().trim()
        let num = await askQuestion('Digite o número que será usado na votação: ')
        num = parseInt(num)
        let cont = 0
        let id = Date.now()
        const novoCandidato = { // Renamed for clarity
            nome,
            partido,
            num,
            cont,
            id
        };

        // This is the line that was corrected
        candidatos.push(novoCandidato);
        console.log('Candidato registrado com sucesso!');

        // Ask the user if they want to add another game.
        resposta = await askQuestion('Deseja cadastrar outro candidato? (s/n): ')
    }
    // After the loop finishes (when the user says 'n'), return to the main menu.
    return
}

module.exports = cadastroCandidato