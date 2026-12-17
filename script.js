function generate() {
var chislo = Math.random() * 100
chislo = Math.floor(chislo) + 1
document.getElementById("result").innerHTML = chislo
}