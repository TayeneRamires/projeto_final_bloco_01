export abstract class ProdutoInfantil {

    private _codigo: number;
    private _nome: string;
    private _categoria: string;   
    private _preco: number;
    private _estoque: number;

    constructor(
        codigo: number,
        nome: string,
        categoria: string,
        preco: number,
        estoque: number
    ) {
        this._codigo = codigo;
        this._nome = nome;
        this._categoria = categoria;
        this._preco = preco;
        this._estoque = estoque;
    }

    // GETTERS E SETTERS

    public get codigo() {
        return this._codigo;
    }

    public set codigo(codigo: number) {
        this._codigo = codigo;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get categoria() {
        return this._categoria;
    }

    public set categoria(categoria: string) {
        this._categoria = categoria;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(qtd: number) {
        this._estoque = qtd;
    }


    public vender(qtd: number): boolean {

        if (this._estoque < qtd) {
            console.log("\nEstoque insuficiente!");
            return false;
        }

        this._estoque = this._estoque - qtd;
        return true;
    }

    public reporEstoque(qtd: number): void {
        this._estoque = this._estoque + qtd;
    }


    public visualizar(): void {
        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Código: " + this._codigo);
        console.log("Nome: " + this._nome);
        console.log("Categoria: " + this._categoria);
        console.log("Preço: R$ " + this._preco.toFixed(2));
        console.log("Quantidade em Estoque: " + this._estoque);
    }

}
