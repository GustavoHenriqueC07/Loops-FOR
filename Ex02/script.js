let soma = 0;

for (let contador = 1; contador <= 10 ; contador++) {
    let Numero = Number(prompt(`Digite o ${contador} número: `));
    soma += Numero
}
alert(`A soma dos numeros é ${soma}`)