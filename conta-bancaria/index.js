import readline from 'readline-sync';
import { Conta } from './Conta.js';

console.log(`=== Simulação de Conta Bancaria ===`)

const ObjConta = new Conta();

ObjConta.id = readline.questionInt("Digite o ID do titular: ")
ObjConta.titular = readline.question("Digite o nome do titular: ");
let deposito = readline.questionFloat("Digite o valor que gostaria de depositar: ");
ObjConta.depositar(deposito);
let saque = readline.questionFloat("Digite o valor que gostaria de sacar: ")
ObjConta.sacar(saque);

console.log("\nVerificando os dados da conta...");
ObjConta.fichaBancaria();