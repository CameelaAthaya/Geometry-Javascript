const prompt = require("prompt-sync")({sigint: true })

let jariJari, luas, volume

jariJari = parseFloat(prompt('Jari-jari bola (r) : '))

luas = 4 * Math.PI * Math.pow(jariJari, 2)
volume = (4 / 3) * Math.PI * Math.pow(jariJari, 3)

console.log(`\n===== Hasil =====`)
console.log(`Luas Permukaan : ${luas.toFixed(2)} cm2`)
console.log(`Volume         : ${volume.toFixed(2)} cm3`)