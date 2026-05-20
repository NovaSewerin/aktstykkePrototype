// Gets container element
var unverifiedAktstykkeContainer = document.getElementById("unverifiedAktstykkeContainer");

// For loop that shows all the unverified aktstykker
for (i = 0; i < aktstykker.aktstykker.length; i++){
  if (getCookie("aktstykke" + i + "Verified") != "true") {
    var aktstykke = document.createElement("div");
    aktstykke.id = "aktstykke-" + i;
    aktstykke.classList.add("aktstykkeGridBox");

    
    // CREATE CHILDREN
    
    // aktstykkeNummer
    var aktstykkeNummer = document.createElement("div");
    aktstykkeNummer.innerHTML = aktstykker.aktstykker[i].nummer;
    aktstykke.appendChild(aktstykkeNummer);
    aktstykkeNummer.classList.add("aktstykkeGridItem");
    
    // aktstykkeMinisterium
    var aktstykkeMinisterium = document.createElement("div");
    aktstykkeMinisterium.innerHTML = aktstykker.aktstykker[i].ministerium;
    aktstykke.appendChild(aktstykkeMinisterium);
    aktstykkeMinisterium.classList.add("aktstykkeGridItem");
    
    // aktstykkeName
    var aktstykkeName = document.createElement("div");
    aktstykkeName.innerHTML = aktstykker.aktstykker[i].sag;
    aktstykke.appendChild(aktstykkeName);
    aktstykkeName.classList.add("aktstykkeGridItem");
    
    // aktstykkeFremsendt
    var aktstykkeFremsendt = document.createElement("div");
    aktstykkeFremsendt.innerHTML = aktstykker.aktstykker[i].fremsendt;
    aktstykkeFremsendt.classList.add("aktstykkeGridItem");
    aktstykke.appendChild(aktstykkeFremsendt);
    
    // aktstykkeAfgjort
    var aktstykkeAfgjort = document.createElement("div");
    aktstykkeAfgjort.innerHTML = aktstykker.aktstykker[i].afgjort;
    aktstykkeAfgjort.classList.add("aktstykkeGridItem");
    aktstykke.appendChild(aktstykkeAfgjort);
    
    /* Not on this page
    // aktstykkeStatus
    var aktstykkeStatus = document.createElement("div");
    aktstykkeStatus.innerHTML = aktstykker.aktstykker[i].status;
    aktstykkeNummer.classList.add("aktstykkeGridItemLast");
    aktstykke.appendChild(aktstykkeStatus);
    */
    
    // akstykkeButton
    var aktstykkeButton = document.createElement("button");
    aktstykkeButton.innerHTML = "Rediger"; // Sets the text of the button
    aktstykkeButton.classList.add("button"); // Adds button class to element
    aktstykkeButton.classList.add("greenButton"); // Adds greenButton class to element
    aktstykkeButton.style = "width: 100%"; // Sets the width to 100%
    aktstykkeButton.id = "aktstykke-" + i;
    aktstykke.appendChild(aktstykkeButton); 
    
    
    
    
    // APPEND CHILD
    unverifiedAktstykkeContainer.appendChild(aktstykke);
    
    // Test to see if the cookie works
    //aktstykkeName.innerHTML = getCookie("aktstykke" + i + "Verified");
  }
}



// Lord forgive me for the crimes i have committed against for loops
try {
document.getElementById("aktstykke-0").onclick = function() {editAktstykke(0);};
} catch (error) {}
try {
document.getElementById("aktstykke-1").onclick = function() {editAktstykke(1);};
} catch (error) {}
try {
document.getElementById("aktstykke-2").onclick = function() {editAktstykke(2);};
} catch (error) {}
try {
document.getElementById("aktstykke-3").onclick = function() {editAktstykke(3);};
} catch (error) {}
try {
document.getElementById("aktstykke-4").onclick = function() {editAktstykke(4);};
} catch (error) {}
try {
document.getElementById("aktstykke-5").onclick = function() {editAktstykke(5);};
} catch (error) {}
try {
document.getElementById("aktstykke-6").onclick = function() {editAktstykke(6);};
} catch (error) {}
try {
document.getElementById("aktstykke-7").onclick = function() {editAktstykke(7);};
} catch (error) {}
try {
document.getElementById("aktstykke-8").onclick = function() {editAktstykke(8);};
} catch (error) {}
try {
document.getElementById("aktstykke-9").onclick = function() {editAktstykke(9);};
} catch (error) {}
try {
document.getElementById("aktstykke-10").onclick = function() {editAktstykke(10);};
} catch (error) {}
try {
document.getElementById("aktstykke-11").onclick = function() {editAktstykke(11);};
} catch (error) {}
try {
document.getElementById("aktstykke-12").onclick = function() {editAktstykke(12);};
} catch (error) {}


// If we ever want to fix this monstrosity, here's my WIP code (it didn't work ;-;)
/*
for (i = 0; i < aktstykker.aktstykker.length; i++) {
  var aktstykkeButton = document.getElementById("aktstykke-"+i);
  //alert(aktstykkeButton.id);
  aktstykkeIndex = aktstykkeButton.id.split("-");
  //alert(aktstykkeIndex[1]);
  aktstykkeButton.onclick = function() {editAktstykke(aktstykkeIndex[1]);}; // Calls the editAktstykke function when the button is clicked
}
*/



// Nova's graveyard for failed attempts to make the buttons work
  //aktstykkeButton.onclick = "location.href='index.html';"; // TEST LINK
  //aktstykkeButton.onclick = "redirect('index.html')"; // TEST LINK
  //aktstykkeButton.addEventListener("click", redirect);
  //aktstykkeButton.onclick = function() {redirect("index.html")};
  //aktstykkeButton.addEventListener("click", redirect("index.html"));
  
  //aktstykkeButton.onclick = function() {location.href = "aktstykkeVerification.html";}; // Sets the link - currently just index.html as a test
  //aktstykkeButton.onclick = function() {editAktstykke(i-1);}; // Calls the editAktstykke function when the button is clicked
  
  //aktstykkeButton.onclick = "editAktstykke(" + i + ")";
  //aktstykkeButton.addEventListener("click", editAktstykke(i));
  //aktstykkeButton.onclick = () => {editAktstykke(i)};
  //aktstykkeButton.onclick = function() {setCookie("currentAktstykke", i, 9999); location.href = "aktstykkeVerification.html";};
  //aktstykekButton.onclick = editAktstykke(i);