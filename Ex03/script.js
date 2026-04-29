let numero = Number(prompt("Digite seu numero:"));
let mensagem = "";

for (let contador = 1; contador <= 20 ; contador++) {
    mensagem += `${numero} * ${contador} = ${numero * contador}\n`;
}
alert(`A tabuada desse numero é \n${mensagem}`)