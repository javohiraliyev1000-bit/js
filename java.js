let akmal = prompt("Ismingizni kiriting:");
let jsco = prompt("Birorta harf kiriting:");
let ismkichiik = akmal.toLowerCase();
let harfKichi = jsco.toLowerCase();
if (ismkichiik.includes(harfKichi)) {
    console.log(`${akmal} ismining ichida ${jsco} harfi mavjud!`);
} else {
    console.log(`${akmal} ismining ichida ${jsco} harfi mavjud emas!`);
}