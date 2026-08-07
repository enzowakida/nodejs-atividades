import readline from "readline-sync";
import { Oficina } from "./Oficina.js";

console.log(`\n--- Controle de Oficina Mecânica ---`);

const Objoficina = new Oficina;

Objoficina.modelo = readline.question(`Qual e o modelo do carro? `);
Objoficina.ano = readline.questionInt(`Qual e o ano de producao dele? `);
Objoficina.placa = readline.question(`Qual e a placa do carro? `)
Objoficina.kmAtual = readline.questionFloat(`Quantos KM ele rodou atualmente? `)
let kmPercorrido = readline.questionFloat(`Quantos KM voce rodou na ultima viagem? `);
Objoficina.registrarViagem(kmPercorrido);

console.log("\n--- Calculando e registrando os dados...");
Objoficina.exibirRelatorio();
