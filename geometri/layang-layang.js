const prompt = require("prompt-sync")({sigint : true})

let luas, keliling, d1, d2, p, q
d1 = parseInt(prompt("d1    : "))
d2 = parseInt(prompt("d2    : "))
p = parseInt(prompt("p  : "))
q = parseInt(prompt("p  : "))
luas = 1/2 * d1 * d2
keliling = 2 * (p + q)
    console.log(`==== Haisil ====`)
    console.log(luas)
    console.log(keliling)