let soma = 0
let mensagem = " ";

for (let contador = 1; contador <= 5; contador++) {
    let nota = Number(prompt(`Digite sua nota ${contador}`));
    soma += nota
}
let media = soma / 5
alert(`Sua média é : ${media}`)