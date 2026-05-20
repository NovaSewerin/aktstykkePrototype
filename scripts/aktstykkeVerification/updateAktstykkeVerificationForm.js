var formNummer = document.getElementById("formNummer");
var formMinisterium = document.getElementById("formMinisterium");
var formSag = document.getElementById("formSag");
var formFremsendt = document.getElementById("formFremsendt");
var formAfgjort = document.getElementById("formAfgjort");
var formStatus = document.getElementById("formStatus");
var formURLFT = document.getElementById("formURLFT");
var formURLPDF = document.getElementById("formURLPDF");
var formFinansår = document.getElementById("formFinansår");

formNummer.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].nummer;
formMinisterium.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].ministerium;
formSag.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].sag;
formFremsendt.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].fremsendt;
formAfgjort.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].afgjort;
formStatus.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].status;
formURLFT.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].URLFT;
formURLPDF.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].URLPDF;
formFinansår.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].finansår;

function updateAktstykkeVerificationForm() {
    //formNummer.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].nummer;
    //alert(getCookie("currentAktstykke"));
}