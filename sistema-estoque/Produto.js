export class Produto {
    // Atributos
    id;
    nome;
    preco;
    quantidade;

    // Métodos 
    exibirRelatorio() {
        console.log(`\n--- Sistema de Estoque ---`);
        console.log(`ID: ${this.id}`);
        console.log(`NOME: ${this.nome}`);
        console.log(`PRECO: ${this.preco}`);
        console.log(`QUANTIDADE: ${this.quantidade}`);
        console.log(`------------------------------\n`);
    }

    calcularValorEmEstoque(){
        return this.quantidade*this.preco;
    }
}