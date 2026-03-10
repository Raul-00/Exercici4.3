function comprovar() {

    let nota = document.getElementById("nota").value;
    let qualificacio = document.getElementById("resultat");






    if (nota < 0 ) {
        document.getElementById("resultat").innerHTML = "NOTA NEGATIVA";
    } else if (nota < 5) {
            document.getElementById("resultat").innerHTML = "SUSPÈS";
    } else if ( nota < 6 ) {
        document.getElementById("resultat").innerHTML = "SUFICIENT";
    } else if (nota < 7) {
        document.getElementById("resultat").innerHTML = "BÉ";
    } else if (nota < 9) {
        document.getElementById("resultat").innerHTML = "NOTABLE";
    } else if (nota <= 10) {
        document.getElementById("resultat").innerHTML = "EXCEL·LENT";
    } else { 
        document.getElementById("resultat").innerHTML = "Nota invàlida";
    }

}