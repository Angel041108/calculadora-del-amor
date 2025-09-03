function calculateLove() {
    const name1 = document.getElementById("name1").value;
    const name2 = document.getElementById("name2").value;
    if (name1 && name2) {
    const regexSoloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!regexSoloLetras.test(name1)) {
        
        document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = "El prmer nombre no debe de ser numero";
        return;
    }
    if (!regexSoloLetras.test(name2)){
        document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = "El segundo nombre no debe de ser numero";
        return;
    }
    const hash = (name1 + name2).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const lovePorcentage = hash % 101;
    if(lovePorcentage === 100){
        confetti({
            particleCount: 150,
            spread:80,
            origin: (0.6)
        });
    }
    document.getElementById("result").style.color = "greeen";
    document.getElementById("result").textContent = `Tienes un ${lovePorcentage} % de compatibilidad`;
}else{
        let mensaje = " Por favor ingresa ambos nombres";
        if(!name1 && name2) mensaje += "El primer nombre esta vacio";
        if(!name2 && name1) mensaje += "El segundo nombre esta vacio";


        const regexNumeros = /[0-9]/;
        if(name1 && regexNumeros.test(name1)) mensaje += " El primer nombre no debe contener numeros";
        if(name2 && regexNumeros.test(name2)) mensaje += " El setgundo nombre no debe contener numeros";

        document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = mensaje;

    }

}
