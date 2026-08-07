export class Pet {
    // Atributos
    id;
    nome;
    idade;
    especie;
    peso;

    // Métodos
    exibirFicha() {
        console.log(`\n--- Sistema de Gerenciamento De Pets ---`);
        console.log(`ID: ${this.id}`);
        console.log(`NOME: ${this.nome}`);
        console.log(`IDADE: ${this.idade}`);
        console.log(`ESPECIE: ${this.especie}`);
        console.log(`PESO: ${this.peso}`);
        console.log(`---------------------\n`)
    }

    verificarSaude() {
        if (this.peso < 2) {
           return "Abaixo do peso";
        }
        else {
            return "Peso normal";
        }
    }
}