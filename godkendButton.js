/* Creates popup and then updates the timer until it redirects */
function godkendButton() {
    
    /* CREATES POPUP ELEMENTS*/
    
    // Creates popup div
    var popup = document.createElement("div");
    popup.classList.add("godkendPopup");
    
    // Creates verificationText div
    var verificationText = document.createElement("div");
    verificationText.innerHTML = "<h1>Aktstykke er godkendt</h1>";
    popup.appendChild(verificationText);
    
    // Commented this part out, because it adds confusion and distractions to the UI. The name of the aktstykke isn't necessary to read at this point
    /*
    // Creates aktstykkeName div
    var aktstykkeName = document.createElement("div");
    aktstykkeName.classList.add("godkendPopupAktstykkeName");
    aktstykkeName.innerHTML = aktstykker.aktstykker[getCookie("currentAktstykke")].sag;
    popup.appendChild(aktstykkeName);
    */
    
    // Creates timer div
    var timer = document.createElement("div");
    timer.innerHTML = "<p>Tager dig tilbage om 5 sekunder...</p>";
    popup.appendChild(timer);
    
    // Append popup to the body element
    var body = document.getElementsByTagName("BODY") [0];
    body.appendChild(popup);
    
    
    
    /* UPDATES THE TIMER */
    
    // Sets the amount of seconds for the timer
    var secondsLeft = 5;
    
    // Counts down and then redirects
    var x = setInterval(function() {
        secondsLeft -= 1; // Reduces seconds left by 1
        
        if (secondsLeft > 1) {
            timer.innerHTML = "<p>Tager dig tilbage om " + secondsLeft + " sekunder...</p>";
        }
        
        // Special grammar case for 1 second
        if (secondsLeft == 1) {
            timer.innerHTML = "<p>Tager dig tilbage om " + secondsLeft + " sekund</p>"; 
        }
        
        // Stops the timer and redirects if it reaches 0
        if (secondsLeft == 0) {
            clearInterval(x);
            setCookie("aktstykke" + getCookie("currentAktstykke") + "Verified", true, 999999);
            
            
            // Checks if there are more unconfirmed aktstykker
            var moreUnconfirmedAktstykker = false;
            for (i = 0; i < aktstykker.aktstykker.length; i++) {
                if (getCookie("aktstykke" + i + "Verified") != "true") {
                    moreUnconfirmedAktstykker = true;
                }
            }
            
            // Redirects based on whether there are more unconfirmed aktstykker
            if (moreUnconfirmedAktstykker) {
                location.href = "aktstykkerUgodkendt.html";
            } else {
                location.href = "aktstykkeSearch.html";
            }
        }
    }, 1000);
}
