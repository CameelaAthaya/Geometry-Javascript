const prompt = require("prompt-sync")({sigint : true})

let volume, luaspermukaan, luas_alas, tinggi, keliling_alas
luas_alas = parseInt(prompt("luas_alas  : "))
keliling_alas = parseInt(prompt("keliling_alas  : "))
tinggi = parseInt(prompt("tinggi    : "))

volume = luas_alas * tinggi
luaspermukaan = 2 * luas_alas + keliling_alas * tinggi
    console.log(`\n`)
    console.log(`===== Hasil =====`)
    console.log("kelilingalas  =", keliling_alas)
    console.log("volume  =", volume)