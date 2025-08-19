function getData(data) {
    return new Promise(function(resolve,reject) {
        setTimeout(function() {
            if (typeof data === "string") {
                resolve(data);
            }
            else {
                reject(new Error("Lütfen string bir değer girin."));
            }
        }, 5000);
    });
}

getData("Merhaba").then(response => console.log(response)).catch(error => console.error(error));
getData(24).then(response => console.log(response)).catch(error => console.error(error));


function addTwo(number) {
    return new Promise((resolve,reject) => {
        setTimeout(function() {
            if (typeof number === "number") {
                resolve(number + 2);
            }
            else {
                reject(new Error("Lütfen bir sayı girin."));
            }
        }, 3000);
    })
}

addTwo(10).then(response => {
    console.log(response);
    return response + 2;
}).then(response => console.log(response)).catch(error => console.error(error));