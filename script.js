let num = Number(prompt("Digite um número irei descobrir se é par ou impar"));
        if(isNaN(num)){//
            alert("Vôce não digitou um número");
        }
        else {
            if(num % 2 == 0){//Faz nós dizer se é par ou impar 
                alert("Seu número é  um par");//Alert:Faz a mensagem aparecer na tela
            }
            else{
                alert("Seu número é  um impar");
            }
        }