function process1(callback) {
    setTimeout(() => {
        console.log("process 1");
        callback();
    }, 3000);
}

function process2() {
    setTimeout(() => {
        console.log("process 2");
    }, 2000);
}

process1(process2);


const langs = ["Python", "Java", "C++"];

function addLang(lang, callback) {
    setTimeout(() => {
        langs.push(lang);
        console.log("Eklendi");
        callback();
    }, 1000);
}

function getAllLangs() {
    setTimeout(() => {
        langs.forEach(function(lang) {
            console.log(lang);
        })
    }, 1000);
}

addLang("JavaScript", getAllLangs);