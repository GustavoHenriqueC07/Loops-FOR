let contador = Number(prompt("Até qual número você deseja vizualizar?"));
let resultado= "";

for (let i = 1; i <= contador; i++) {
    resultado = resultado + i + " ";
}
alert (resultado);