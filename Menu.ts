import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';

export function main(): void {

    let opcao: number;

    while (true) {

        console.clear();

        console.log(`
${colors.fg.magenta}❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤

                MUNDO ROSINHA KIDS

❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤
            1 - Cadastrar Roupa Infantil
            2 - Listar Peças
            3 - Buscar Peça por Código
            4 - Atualizar Informações da Peça
            5 - Deletar Peça
            6 - Sair
❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤
${colors.reset}
`);

        console.log(colors.fg.whitestrong,"Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        
        if (opcao === 6) {
            console.log(colors.fg.whitestrong,
                "\nObrigada por visitar o Mundo Rosinha Kids!👶🌸");
            console.log(colors.reset);
            break; 
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.magenta,
                    "\nVocê escolheu: Cadastrar Roupa Infantil\n", colors.reset);
                break;

            case 2:
                console.log(colors.fg.magenta,
                    "\nVocê escolheu: Listar Peças\n", colors.reset);
                break;

            case 3:
                console.log(colors.fg.magenta,
                    "\nVocê escolheu: Buscar Peça por Código\n", colors.reset);
                break;

            case 4:
                console.log(colors.fg.magenta,
                    "\nVocê escolheu: Atualizar Informações da Peça\n", colors.reset);
                break;

            case 5:
                console.log(colors.fg.magenta,
                    "\nVocê escolheu: Deletar Peça\n", colors.reset);
                break;

            default:
                console.log(colors.fg.red,
                    "\nOpção inválida! 💗 Por favor, escolha um número entre 1 e 5.\n", colors.reset);
                break;
        }

        console.log("\nPressione ENTER para continuar...");
        readlinesync.prompt();
    }
}

main();

function sobre(): void {
    console.log(`
${colors.fg.magenta}❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤

        Projeto Desenvolvido por:
              Tayene Ramires
        E-mail: tayene000@gmail.com
        GitHub: https://github.com/TayeneRamires

❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤❤
${colors.reset}
`);
}

function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();