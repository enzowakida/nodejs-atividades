import readline from 'readline-sync';
import { Pizza } from './Pizza.js';

console.log(`\n=== ATENDIMENTO ===`)

const ObjPizza = new Pizza;

ObjPizza.sabor = readline.question("Digite o sabor da Pizza: ");
ObjPizza.tamanho = readline.question("Digite o tamanho da Pizza: ");
ObjPizza.quantidade = readline.questionInt("Digite a quantidade de Pizzas: ");

console.log(`\n--- Verificando o seu pedido...`)
ObjPizza.exibirRecibo();
console.log("Total: R$" + ObjPizza.calcularTotal());