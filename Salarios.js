function sumarsalario(){
    //definir variables y cambiar tipo de dato a a número
    let salario1 = parseFloat(document.getElementById("empleado1").value);
    let salario2 = parseFloat(document.getElementById("empleado2").value);
    let salario3 = parseFloat(document.getElementById("empleado3").value);
    let salario4 = parseFloat(document.getElementById("empleado4").value);
    let salario5 = parseFloat(document.getElementById("empleado5").value);
    //realizar la suma
    let total = salario1 + salario2 + salario3 + salario4 + salario5;
    //mostrar el resultado´+{}
    document.getElementById("resultado").innerHTML = "El total de los salarios es: " + total;
}