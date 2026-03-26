const prompt = require("prompt-sync")({sigint : true})

let luas, keliling, d1, d2, sisi
d1 = parseInt(prompt("d1    : "))
d2 = parseInt(prompt("d2    : "))
sisi = parseInt(prompt("sisi    : "))
luas = 1/2 * d1 * d2 
keliling = 4 * sisi
    console.log(`==== Hasil ====`)
    console.log(luas)
    console.log(keliling)