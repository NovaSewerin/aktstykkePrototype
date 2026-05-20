// Script that creates a bunch of sample aktstykker as examples
/*var testAktstykker = '{"aktstykker":[' +
    '{"verified":true,"name":"Aktstykke om lort"},' +
    '{"verified":false,"name":"Aktstykke om tis 1"},' +
    '{"verified":false,"name":"Aktstykke om tis 2"},' +
    '{"verified":false,"name":"Aktstykke om tis 3"},' +
    '{"verified":false,"name":"Aktstykke om tis 4"},' +
    '{"verified":true,"name":"Aktstykke om tis 5"},' +
    '{"verified":true,"name":"Aktstykke om tis 6"},' +
    '{"verified":false,"name":"Aktstykke om hvorfor Nova skal få 12"}]}';

var aktstykker = JSON.parse(testAktstykker);*/

// Requires scripts/aktstykker.js to be loaded
function createTestAktstykker() {
    //var testAktstykker = '{"aktstykker":[';
    for (i = 0; i < aktstykker.aktstykker.length; i++) {
      //document.cookie = "aktstykke" + i + "Verified=" + aktstykker.aktstykker[i].verified;
      setCookie("aktstykke" + i + "Verified", aktstykker.aktstykker[i].godkendt, 999999);
    }
}

//createTestAktstykker();


var unverifiedAktstykkeContainer = document.getElementById("unverifiedAktstykkeContainer");
unverifiedAktstykkeContainer.innerHTML = getCookie("aktstykke0Verified");
//alert(getCookie("aktstykke0Verified"));

/*
// Test to see if the cookie reading works
if (getCookie("aktstykke0Verified") == false) {
    unverifiedAktstykkeContainer.innerHTML = "hiii";
    //alert(getCookie("test"));
}
*/
//createTestAktstykker();

document.cookie = "test=blalaka;path=/";

// Gets container element
//var unverifiedAktstykkeContainer = document.getElementById("unverifiedAktstykkeContainer");
//unverifiedAktstykkeContainer.innerHTML = aktstykker.aktstykker[1].verified;