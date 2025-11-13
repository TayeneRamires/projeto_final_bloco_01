import { RoupaInfantil } from "./src/model/RoupaInfantil";

console.log("\n=== TESTE DA ETAPA 2 ===\n");

const roupa = new RoupaInfantil(
    1,
    "Vestido Rosinha",
    "Roupa",
    89.90,
    10,
    "4",
    "menina",
    "2-4 anos"
);

console.log("Exibindo informações da roupa (polimorfismo):");
roupa.visualizar();

console.log("\nAlterando nome...");
roupa.nome = "Vestido Rosinha - Nova Coleção";

console.log("\nExibindo novamente:");
roupa.visualizar();

console.log("\nTeste concluído com sucesso!\n");
