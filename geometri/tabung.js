const prompt = require("prompt-sync")({sigint : true})

let volume, luas_permukaan, pi, tinggi, r
tinggi = parseInt(prompt("tinggi    : "))
pi = parseInt(prompt("pi    : "))
r = parseInt(prompt("r  : "))
volume = pi * r * r * tinggi
luas_permukaan = 2 * pi * r * (r + tinggi)
    console.log(`====Hasil====`)
    console.log("volume =", volume)
    console.log("luas_permukaan = ", luas_permukaan)