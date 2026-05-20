// Random example aktstykker
// DEPRECATED - only "verified" and "name"
var testAktstykkerOld = '{"aktstykker":[' +
    '{"verified":true,"name":"Aktstykke om lort"},' +
    '{"verified":false,"name":"Aktstykke om \' § ååå tis 1"},' +
    '{"verified":false,"name":"Aktstykke om tis 2"},' +
    '{"verified":false,"name":"Aktstykke om tis 3"},' +
    '{"verified":false,"name":"Aktstykke om tis 4"},' +
    '{"verified":true,"name":"Aktstykke om tis 5"},' +
    '{"verified":true,"name":"Aktstykke om tis 6"},' +
    '{"verified":false,"name":"Aktstykke om hvorfor Nova skal få 12"}]}';



// Random example aktstykker
// Updated so "verified"->"godkendt" and "name"->"sag"
var testAktstykker = '{"aktstykker":[' +
    '{"godkendt":true,"sag":"Aktstykke om lort"},' +
    '{"godkendt":false,"sag":"Aktstykke om \' § ååå tis 1"},' +
    '{"godkendt":false,"sag":"Aktstykke om tis 2"},' +
    '{"godkendt":false,"sag":"Aktstykke om tis 3"},' +
    '{"godkendt":false,"sag":"Aktstykke om tis 4"},' +
    '{"godkendt":true,"sag":"Aktstykke om tis 5"},' +
    '{"godkendt":true,"sag":"Aktstykke om tis 6"},' +
    '{"godkendt":false,"sag":"Aktstykke om hvorfor Nova skal få 12"}]}';



// Actual aktstykker from 2025-2026, starting with aktstykke 160 and ending with aktstykke 172
/*
 * attributes:
 * -godkendt
 * -nummer
 * -ministerium
 * -sag
 * -fremsendt
 * -afgjort
 * -status
 * -URLFT
 * -URLPDF
 * -finansår
 */
var aktstykker2025_2026 = '{"aktstykker":[' +
    '{"godkendt":true,"nummer":"160","ministerium":"§ 28 Transportministeriet","sag":"Aktstykke om køb af Odinsvej 9, 2600 Glostrup","fremsendt":"2026-02-18","afgjort":"2026-02-26","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.160/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk160/20251_aktstk_afgjort160.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"161","ministerium":"§ 14 Udlændinge- & Integrationsministeriet","sag":"Orienterende aktstykke om afslutning af UIM\'s it-projekt om Øget brug af biometri","fremsendt":"2026-02-18","afgjort":"","status":"Til efterretning","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.161/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk161/20251_aktstk_afgjort161.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"162","ministerium":"§ 08 Erhvervsministeriet","sag":"Aktstykke om Build with Ukraine","fremsendt":"2026-02-18","afgjort":"","status":"Henstående","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.162/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk162/20251_aktstk_anmeldt162.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"163","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om tilskud til Dansk Sangskat","fremsendt":"2026-02-20","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.163/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk163/20251_aktstk_afgjort163.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"164","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om udlodningsmidler til Dansk Tegneserieråd","fremsendt":"2026-02-23","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.164/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk164/20251_aktstk_afgjort164.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"165","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om opførelse af statuer","fremsendt":"2026-02-24","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.165/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk165/20251_aktstk_afgjort165.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"166","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om finansiering af budgetanalyser af det Kgl. Bibliotek","fremsendt":"2026-02-24","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.166/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk166/20251_aktstk_afgjort166.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"167","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om udmøntning af initiativer i litteraturhandlingsplan","fremsendt":"2026-02-24","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.167/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk167/20251_aktstk_afgjort167.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"168","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om støtte til kriseramte cirkusser","fremsendt":"2026-02-25","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.168/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk168/20251_aktstk_afgjort168.pdf","finansår":"2025/2026"},' +
    '{"godkendt":true,"nummer":"169","ministerium":"§ 21 Kulturministeriet","sag":"Aktstykke om tilskud til museer i Grønland","fremsendt":"2026-02-25","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.169/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk169/20251_aktstk_afgjort169.pdf","finansår":"2025/2026"},' +
    '{"godkendt":false,"nummer":"170","ministerium":"§ 16 Indenrigs- & Sundhedsministeriet","sag":"Aktstykke om indkøb af vacciner mod fugleinfluenza","fremsendt":"2026-02-25","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.170/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk170/20251_aktstk_afgjort170.pdf","finansår":"2025/2026"},' +
    '{"godkendt":false,"nummer":"171","ministerium":"§ 27 Ministeriet for Grøn Trepart","sag":"Aktstykke om bevillingsmæssig hjemmel til tilskudsordning for kvælstofvådområder","fremsendt":"2026-02-26","afgjort":"2026-03-05","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.171/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk171/20251_aktstk_afgjort171.pdf","finansår":"2025/2026"},' +
    '{"godkendt":false,"nummer":"172","ministerium":"§ 28 Transportministeriet","sag":"Tidligere fortroligt aktstykke L af 30. oktober 2025 om Kørestrømsfornyelse Østerport-Svanemøllen ekskl. Østerport Station","fremsendt":"2026-02-03","afgjort":"2025-10-30","status":"Tiltrådt","URLFT":"https://www.ft.dk/samling/20251/aktstykke/aktstk.172/index.htm","URLPDF":"https://www.ft.dk/RIPdf/samling/20251/aktstykke/aktstk172/20251_aktstk_afgjort172.pdf","finansår":"2025/2026"}]}';

var aktstykker = JSON.parse(aktstykker2025_2026);

/*
// Requires scripts/aktstykker.js to be loaded
function createTestAktstykker() {
    //var testAktstykker = '{"aktstykker":[';
    for (i = 0; i < aktstykker.aktstykker.length; i++) {
      //document.cookie = "aktstykke" + i + "Verified=" + aktstykker.aktstykker[i].verified;
      setCookie("aktstykke" + i + "Verified", aktstykker.aktstykker[i].verified, 999999);
      //alert("POOP");
    }
}

createTestAktstykker();
*/