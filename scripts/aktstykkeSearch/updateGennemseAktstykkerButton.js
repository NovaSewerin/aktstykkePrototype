function updateGennemseAktstykkerButton() {
    
}


const gennemseAktstykkerNumber = document.getElementById("gennemseAktstykkerNumber"); // Gets the span element with the number

var numUnverifiedAktstykker = 0; // Sets initial number to 0

// Goes through each aktstykke and checks if it's unverified. Adds 1 to the number if it is
for (i = 0; i < aktstykker.aktstykker.length; i++){
  if (getCookie("aktstykke" + i + "Verified") != "true") {
      numUnverifiedAktstykker += 1;
  }
}

gennemseAktstykkerNumber.innerHTML = "(" + numUnverifiedAktstykker + ")";
if (numUnverifiedAktstykker == 0) {
    gennemseAktstykkerNumber.style = "color: #066B43;";
}