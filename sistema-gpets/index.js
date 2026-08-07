import readline from 'readline-sync';
import { Pet } from './Pet.js';

console.log(`=== Sistema de Gerenciamento de Pets ===`);

const ObjPet = new Pet();

ObjPet.id = readline.questionInt("Digite o id do pet: ")
ObjPet.nome = readline.question("Digite o nome do pet: ");
ObjPet.idade = readline.questionInt("Digite a idade do pet: ");
ObjPet.especie = readline.question("Digite a especie do pet:");
ObjPet.peso = readline.questionFloat("Digite o peso do pet: ");

console.log("\nVerificando dados do animal...")
ObjPet.exibirFicha();
console.log(ObjPet.verificarSaude());