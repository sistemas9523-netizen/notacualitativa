let nota = prompt("Ingrese una nota numerica");

    if (isNaN(nota)){
        alert("Error la nota no es un numero");
        }else{   
            nota = Number(nota);

    let resultado = "";
     if (nota >= 90 && nota <= 100) {
        resultado = "Muy bueno (MB)";
    } else if(nota >= 75 && nota <=89){
        resultado = "Bueno (B)";


    } else if (nota >= 60 && nota <=74) {
        resultado = "Regular (R)";
    } else if (nota <= 59){
        resultado = "Deficiente (D)";
    } else {
        resultado = "No aprueba";
    } 
    alert ("La nota" + nota + " Equivale a: " + resultado);   
    }
