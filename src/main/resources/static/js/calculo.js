function verificar(opcion){
    let num = document.getElementById('num');
    let res = document.getElementById('res');
    let boton = document.getElementById('boton');
    if(opcion == 1){
        if(par(num.value) === true){
            res.value="Es par";
        }
        else
            res.value="No es par";
    }
    else if(opcion==0){
        if(num.value==1)
            res.value="El 1 no es primo ni compuesto"
        else {
            if (primo(num.value) == true) {
                res.value = "Es primo";
            } else
                res.value = "No es primo";
        }
    }
    else if(opcion==2){
        boton.textContent="Calcular";
        res.value=fact(num.value);
    }
    else if(opcion==3){
        res.value=sumpar(num.value);
    }
    else if(opcion==4){
        res.value=sumipar(num.value);
    }
}
function cambio(){
    let boton = document.getElementById('boton');
    let opcion = document.getElementById('opcion');
    if(opcion.value == 0 || opcion.value == 1)
        boton.textContent="Verificar";
    else
        boton.textContent="Calcular";
}
function par(num){
    let div= num%2;
    if(div == 0){
        return true;
    }
    else
        return false;
}
function primo(num){
    let p=0;
    if(num != 2) {
        for (let i = 2; i < num; i++) {
            p = num % i
            if (p == 0)
                return false;
        }
        return true;
    }
    else
        return true;
}
function fact(num){
    let res=0;
    if(num != 0){
        res= num*fact(num-1);
    }
    else {
        res=1;
    }

    return res;
}
function sumpar(num){
    let res=0;
    for(let i=0; i<=num; i++){
        if(par(i) == true){
            res=parseInt(res) + parseInt(i);
        }
    }
    return res;
}
function sumipar(num){
    let res=0;
    for(let i=0; i<=num; i++){
        if(par(i) == false){
            res=parseInt(res) + parseInt(i);
        }
    }
    return res;
}