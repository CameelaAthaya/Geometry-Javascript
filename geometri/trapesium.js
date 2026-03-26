const prompt = require("prompt-sync")({sigint: true })

let sisiA, sisiB, tinggi, sisiMiring1, sisiMiring2, luas, keliling

sisiA = parseFloat(prompt('Sisi atas (a)     : '))
sisiB = parseFloat(prompt('Sisi bawah (b)    : '))
tinggi = parseFloat(prompt('Tinggi (t)        : '))
sisiMiring1 = parseFloat(prompt('Sisi miring 1     : '))
sisiMiring2 = parseFloat(prompt('Sisi miring 2     : '))

luas = 0.5 * (sisiA + sisiB) * tinggi

keliling = sisiA + sisiB + sisiMiring1 + sisiMiring2

console.log(`\n===== Hasil =====`)
console.log(`Luas     : ${luas} cm2`)
console.log(`Keliling : ${keliling} cm`)