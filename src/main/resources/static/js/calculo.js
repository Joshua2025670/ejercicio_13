function verificar(opcion){
    let num = document.getElementById('num');
    let res = document.getElementById('res');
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
        res.value=fact(num.value);
    }
    else if(opcion==3){
        if(par(num.value) == true)
            res.value=num.value;
        else
            res.value=parseInt(num.value)+1;
    }
    else if(opcion==4){
        if(par(num.value) == false)
            res.value=num.value;
        else
            res.value=parseInt(num.value)+1;
    }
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