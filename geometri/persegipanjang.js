const prompt = require ("prompt-sync")({sigint : true})

let luas, keliling, panjang, lebar;

panjang = parseInt(prompt("panjang  : "))
lebar = parseInt(prompt("lebar  : "))
luas = panjang * lebar;
keliling = 2 * (panjang + lebar)

console.log(`===== Hasil =====`)
console.log(luas)
console.log(keliling)