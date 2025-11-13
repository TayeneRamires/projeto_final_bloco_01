import { RoupaInfantil } from "../model/RoupaInfantil";
import { IRoupaRepository } from "../repository/IRoupaRepository";
import { colors } from "../util/Colors";

export class RoupaController implements IRoupaRepository {

    private listaRoupas: Array<RoupaInfantil> = new Array<RoupaInfantil>();
    codigo: number = 0;

    procurarPorCodigo(codigo: number): void {
        let buscaRoupa = this.buscarNoArray(codigo);

        if (buscaRoupa != null) {
            buscaRoupa.visualizar();
        } else {
            console.log(colors.fg.red,
                "\nA peça de código: " + codigo + " não foi encontrada!",
                colors.reset);
        }
    }

    listarTodas(): void {
        for (let roupa of this.listaRoupas) {
            roupa.visualizar();
        }
    }

    cadastrar(roupa: RoupaInfantil): void {
        this.listaRoupas.push(roupa);
        console.log(colors.fg.green,
            "\nA peça de código: " + roupa.codigo + " foi cadastrada com sucesso!",
            colors.reset);
    }

    atualizar(roupa: RoupaInfantil): void {
        let buscaRoupa = this.buscarNoArray(roupa.codigo);

        if (buscaRoupa != null) {
            this.listaRoupas[this.listaRoupas.indexOf(buscaRoupa)] = roupa;
            console.log(colors.fg.green,
                "\nA peça de código: " + roupa.codigo + " foi atualizada com sucesso!",
                colors.reset);
        } else {
            console.log(colors.fg.red,
                "\nA peça de código: " + roupa.codigo + " não foi encontrada!",
                colors.reset);
        }
    }

    deletar(codigo: number): void {
        let buscaRoupa = this.buscarNoArray(codigo);

        if (buscaRoupa != null) {
            this.listaRoupas.splice(this.listaRoupas.indexOf(buscaRoupa), 1);
            console.log(colors.fg.green,
                "\nA peça de código: " + codigo + " foi apagada com sucesso!",
                colors.reset);
        } else {
            console.log(colors.fg.red,
                "\nA peça de código: " + codigo + " não foi encontrada!",
                colors.reset);
        }
    }

    public vender(codigo: number, quantidade: number): void {
        let roupa = this.buscarNoArray(codigo);

        if (roupa != null) {

            if (roupa.vender(quantidade) == true) {
                console.log(colors.fg.green,
                    "\nVenda realizada com sucesso! Código: " + codigo +
                    " | Quantidade: " + quantidade,
                    colors.reset);
            }

        } else {
            console.log(colors.fg.red,
                "\nA peça de código: " + codigo + " não foi encontrada!",
                colors.reset);
        }
    }

    public repor(codigo: number, quantidade: number): void {
        let roupa = this.buscarNoArray(codigo);

        if (roupa != null) {
            roupa.reporEstoque(quantidade);
            console.log(colors.fg.green,
                "\nEstoque reposto com sucesso! Código: " + codigo +
                " | Quantidade: " + quantidade,
                colors.reset);
        } else {
            console.log(colors.fg.red,
                "\nA peça de código: " + codigo + " não foi encontrada!",
                colors.reset);
        }
    }

  
    public gerarCodigo(): number {
        return ++this.codigo;
    }

    public buscarNoArray(codigo: number): RoupaInfantil | null {

        for (let roupa of this.listaRoupas) {
            if (roupa.codigo === codigo)
                return roupa;
        }

        return null;
    }

}
