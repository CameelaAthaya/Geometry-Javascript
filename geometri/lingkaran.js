const prompt = require("prompt-sync")({sigint : true})

let luas, keliling, pi, r
pi = parseFloat(prompt("pi    : "))  
r = parseInt(prompt("r  : "))  // r = jari jari lingkaran
luas = pi * r * r
keliling = 2 * pi * r
    console.log(`==== Hasil ====`)
    console.log("keliling = ", keliling)
    console.log("luas = ", luas)