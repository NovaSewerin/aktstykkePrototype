function editAktstykke(aktstykkeIndex) {
    setCookie("currentAktstykke", aktstykkeIndex, 9999);
    location.href = "aktstykkeVerification.html";
}