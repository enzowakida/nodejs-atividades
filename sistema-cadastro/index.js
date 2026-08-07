import readline from 'readline-sync';
import { Pessoa } from './Pessoa.js';

console.log("=== SISTEMA DE CADASTRO ===\n");

// 1. Criando uma cópia do objeto na memória RAM
const ObjPessoa = new Pessoa();
const Pessoa2 = new Pessoa();

// 2. Coletando dados do usuário via terminal
ObjPessoa.id = readline.questionInt("Digite o ID da pessoa: ");
ObjPessoa.nome = readline.question("Digite o seu nome: ");
ObjPessoa.endereco = readline.question("Digite o seu endereco: ");
ObjPessoa.profissao = readline.question("Digite a sua profissao: ");
ObjPessoa.cpf = readline.questionInt("Digite o CPF da pessoa: ");
ObjPessoa.rg = readline.question("Digite o RG da pessoa: ");

// 3. Processamento e Saída utilizando os métodos da Classe
console.log("\nProcessando regras de negócio...");
ObjPessoa.exibirRelatorio();

// 4. Coletando dados do usuário via terminal
Pessoa2.id = readline.questionInt("Digite o ID da pessoa: ");
Pessoa2.nome = readline.question("Digite o seu nome: ");
Pessoa2.endereco = readline.question("Digite o seu endereco: ");
Pessoa2.profissao = readline.question("Digite a sua profissao: ");
Pessoa2.cpf = readline.questionInt("Digite o CPF da pessoa: ");
Pessoa2.rg = readline.question("Digite o RG da pessoa: ");

// 5. Processamento e Saída utilizando os métodos da Classe
console.log("\nProcessando regras de negócio...");
Pessoa2.exibirRelatorio();

// Digitar antes de executar chcp 65001