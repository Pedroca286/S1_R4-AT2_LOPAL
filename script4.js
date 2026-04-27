 let senha = Number(prompt("Coloque uma senha em número aqui"));
        let senhaconfirmada = Number(prompt("Confirme aqui a sua senha"));
if (isNaN(senha)) {
            alert("Vôce não digitou só número");
}
            
    else {
    if (senha == senhaconfirmada) {
    alert(`A senha está correta`);
    }
    else {
    if (senha != senhaconfirmada);
    alert(`As senhas é difertente , Bloqueado!`);
    }
}