import { RoupaInfantil } from "../model/RoupaInfantil";

export interface IRoupaRepository {

   
    procurarPorCodigo(codigo: number): void;
    listarTodas(): void;
    cadastrar(roupa: RoupaInfantil): void;
    atualizar(roupa: RoupaInfantil): void;
    deletar(codigo: number): void;

    vender(codigo: number, quantidade: number): void;
    repor(codigo: number, quantidade: number): void;

}
