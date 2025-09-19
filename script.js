function verificar() {
   let rango = parseFloat(document.getElementById("valornum").value);
   const multiplicacionDiv = document.getElementById("multiplicacion");
   multiplicacionDiv.innerHTML = '';
   if (rango >= 1 && rango <= 10) {
        console.log("El número está dentro del rango :)");
        let suma = 0;
        for (let i = 1; i <= 10; i++) {
            let tabla = rango * i;
            suma += tabla;
            multiplicacionDiv.innerHTML += `${rango} x ${i} = ${tabla} <br>`;
        }
        multiplicacionDiv.innerHTML += `<br><strong>Suma total: ${suma}</strong>`;
    } else {
        console.error("Error: El número está fuera del rango :(");
        multiplicacionDiv.innerHTML = '<span style="color:red;">Error: El número está fuera del rango (1-10).</span>';
    }
}
