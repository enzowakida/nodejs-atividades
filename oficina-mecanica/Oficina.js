export class Oficina {
    // Atributos
    modelo;
    placa;
    ano;
    kmAtual = 0;

    verificarRevisao() {
        if (this.kmAtual > 10000) {
            return "Revisão necessária!";
        }
        else {
            return "Tudo certo!";
        }
    }
    registrarViagem(kmPercorrido) {
        return this.kmAtual += kmPercorrido;
    }

    exibirRelatorio() {
        console.log(`\n--- Controle de Oficina Mecanica ---`);
        console.log(`MODELO: ${this.modelo}`);
        console.log(`PLACA: ${this.placa}`);
        console.log(`ANO: ${this.ano}`);
        console.log(`KM ATUAL: ${this.kmAtual}`);
        console.log(`VERIFICAR REVISAO: ${this.verificarRevisao()}`);
        console.log(`----------------------------\n`);
    }
}