const {rl, askQuestion} = require('./readline')
const cadastroCanditado = require('./cadastroCandidato')
const registroVoto = require('./registroVoto')
const contagemVotacao  = require('./ContagemVotacao')

async function exibirMenuAsync() {
    
    // We use a 'while' loop to keep the menu running until the user decides to exit.
    let continuar = true;
    while (continuar) {
        console.log("qual opção você vai usar?: \n1 -> Cadastrar Candidato \n2 -> Votar \n3 -> Contar votos \n4 -> Fechar Programa\n");
        // Here we 'await' the user's input, making the code synchronous-looking.
        const input = await askQuestion("escolha a opção: ");
        const op = parseInt(input);

        switch (op) {
            case 1:
                await cadastroCanditado();
                break;
            case 2:
                await registroVoto();
                break;
            case 3:
                await contagemVotacao()
                break
            case 4:
                console.log('até mais!');
                // Set 'continuar' to false to exit the loop.
                rl.close();
                continuar = false;
                break;
            default:
                console.log('Operação inválida! Tente novamente');
                // The loop will automatically display the menu again.
                break;
        }
    }
}

// Call the async function to start the program.
exibirMenuAsync();