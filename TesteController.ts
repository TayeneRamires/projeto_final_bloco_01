import { RoupaInfantil } from "./src/model/RoupaInfantil";
import { RoupaController } from "./src/controller/RoupaController";

console.log("\n=== TESTE DA CONTROLLER (ETAPA 3) ===\n");

const controller = new RoupaController();


const vestido = new RoupaInfantil(
    1,
    "Vestido Rosinha",
    "Roupa",
    89.90,
    10,
    "4",
    "menina",
    "2-4 anos"
);

const camiseta = new RoupaInfantil(
    2,
    "Camiseta Mundo Rosinha",
    "Roupa",
    49.90,
    20,
    "6",
    "unissex",
    "4-6 anos"
);


controller.cadastrar(vestido);
controller.cadastrar(camiseta);


controller.listarTodas();


controller.procurarPorCodigo(1);


controller.vender(1, 2);

controller.repor(2, 5);


const camisetaAtualizada = new RoupaInfantil(
    2,
    "Camiseta Mundo Rosinha - Nova Coleção",
    "Roupa",
    59.90,
    25,
    "6",
    "unissex",
    "4-6 anos"
);

controller.atualizar(camisetaAtualizada);


controller.listarTodas();


controller.deletar(1);


controller.listarTodas();

console.log("\n=== FIM DO TESTE DA CONTROLLER ===\n");
