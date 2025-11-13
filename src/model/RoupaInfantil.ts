import { ProdutoInfantil } from "./ProdutoInfantil";

export class RoupaInfantil extends ProdutoInfantil {

    private _tamanho: string;
    private _genero: string;
    private _faixaEtaria: string;

    constructor(
        codigo: number,
        nome: string,
        categoria: string,
        preco: number,
        estoque: number,
        tamanho: string,
        genero: string,
        faixaEtaria: string
    ) {
        super(codigo, nome, categoria, preco, estoque);

        this._tamanho = tamanho;
        this._genero = genero;
        this._faixaEtaria = faixaEtaria;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public get genero() {
        return this._genero;
    }

    public set genero(genero: string) {
        this._genero = genero;
    }

    public get faixaEtaria() {
        return this._faixaEtaria;
    }

    public set faixaEtaria(faixa: string) {
        this._faixaEtaria = faixa;
    }


    public visualizar(): void {
        super.visualizar(); 
        console.log("Tamanho: " + this._tamanho);
        console.log("Gênero: " + this._genero);
        console.log("Faixa Etária: " + this._faixaEtaria);
    }

}
