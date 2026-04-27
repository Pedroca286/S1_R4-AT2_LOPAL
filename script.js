let Vcompra = Number(prompt("Digite o valor da sua compra aqui, eu descobrirei um 2% de desconto se a compra for maior que R$150,00 se for menor você recebera um cashback de 2%"));
let Vtotal;
let Vdesconto;
let cashback;
if (isNaN(Vcompra)) {
    alert("Vôce não digitou um número");
        }
else {
    if (Vcompra >= 150) {
    alert(`O valor do desconto é de ${(Vdesconto = Vcompra * 0.02).toFixed(2)}, e o valor total é de ${(Vtotal = Vcompra - Vdesconto).toFixed(2)}`);
    }
    else {
    Vcashback = Vcompra * 0.02;
    alert(`O valor do cashback é de ${Vcashback} reais, e o valor total é de ${Vcompra} reais.`);
    }
}