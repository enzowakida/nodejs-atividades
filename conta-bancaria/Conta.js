export class Conta {
    // Atributos
    titular;
    saldo = 0;

    // Métodos
    fichaBancaria() {
        console.log(`\n--- Conta Bancaria ---`);
        console.log(`TITULAR: ${this.titular}`);
        console.log(`SALDO: ${this.saldo}`);
        console.log(`----------------------\n`);
    }
    depositar(deposito) {
        this.saldo += deposito;
    }
    sacar(saque) {
        this.saldo -= saque;
    }
    exibirSaldo() {
        console.log(`${this.saldo}`);
    }
}