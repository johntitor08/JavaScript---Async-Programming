// Set Timeout

setTimeout(function() {
    console.log("naber");
}, 1000);

let i = 0;
let value = setInterval(function() {
    i++;
    console.log("Sayı : " + i);
}, 1000);

setTimeout(() => {
    clearInterval(value);
}, 10000);