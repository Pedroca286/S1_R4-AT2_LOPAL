let altura = Number(prompt("Digite sua altura aqui se passar de 1.40 pode entrar no brinquedo , se não passar , não entra"));

if (isNaN(altura)) {
    alert("Vôce não digitou sua altura");
}
else {
    if (altura >= 1.40) {
        alert(`Sua altura é de  ${(altura).toFixed(2)}, então pode entra no brinquedo `);
    }
    else {
        if (altura < 1.40){
            alert(`Sua altura é de ${altura} então não pode entrar .`);
        }
    }
}