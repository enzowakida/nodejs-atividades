import readline from 'readline-sync';
import { Notas } from './Notas.js';

console.log("=== Sistema de Notas de Alunos ===");

const ObjNotas = new Notas();

ObjNotas.nome = readline.question("Digite o nome do aluno: ");
ObjNotas.nota1 = readline.questionFloat("Digite o valor da primeira nota: ");
ObjNotas.nota2 = readline.questionFloat("Digite o valo da segunda nota: ");

console.log(`\n---Verificando a media da notas...`);
ObjNotas.fichaEscolar();
console.log(ObjNotas.mediaEscolar());
console.log(ObjNotas.situacaoEscolar());

