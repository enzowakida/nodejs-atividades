export class Pessoa {
    id;
    nome;
    endereco;
    profissao;
    cpf;
    rg;

    exibirRelatorio() {
        console.log(`\n--- Cadastro de usuário ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`profissão: ${this.profissao}`);
        console.log(`cpf: ${this.cpf}`);
        console.log(`rg: ${this.rg}`);
        console.log(`----------------------------\n`);
    }
}