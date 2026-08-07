export class Notas {
    // Atributos
    nome;
    nota1;
    nota2;

    //Métodos
    fichaEscolar() {
        console.log(`\n--- Sistema de Notas de Alunos ---`);
        console.log(`NOME: ${this.nome}`);
        console.log(`NOTA 1: ${this.nota1}`);
        console.log(`NOTA 2: ${this.nota2}`);
        console.log(`-------------------------\n`);
    }
    mediaEscolar() {
    return (this.nota1 + this.nota2) / 2;
    }
    situacaoEscolar() {
        if (this.mediaEscolar < 7) {
            return "Reprovado"
        }
        else {
            return "Aprovado"
        }
    }
}