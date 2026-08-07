export class Pizza {
    // Atributos
    sabor;
    tamanho;
    quantidade;
    precoUnitario = 40;

    calcularTotal() {
        return (this.quantidade * this.precoUnitario);
    }
    exibirRecibo() {
        console.log(`\n--- RECIBO ---`);
        console.log(`Sabor: ${this.sabor}`);
        console.log(`Tamanho: ${this.tamanho}`);
        console.log(`Quantidade: ${this.quantidade}`);
        console.log(`Preco Unitario: ${this.precoUnitario}`);
        console.log(`-------------------------------------\n`);
    }
}