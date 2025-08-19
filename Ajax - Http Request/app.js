class Request {
    constructor() {
        this.xhr = new XMLHttpRequest();
    }

    get(url, callback) {
        this.xhr.open("GET", url);

        this.xhr.onload = function() {
            if (this.status === 200) {
                callback(null, this.responseText);
            }
            else {
                callback("Hata var.", null);
            }
        }

        this.xhr.send();
    }

    post(url, data, callback) {
        this.xhr.open("POST", url);
        this.xhr.setRequestHeader("Content-type", "application/json");

        this.xhr.onload = () => {
            if (this.xhr.status === 201) {
                callback(null, this.xhr.responseText);
            }
            else {
                callback("Hata var.", null);
            }
        }

        this.xhr.send(JSON.stringify(data));
    }

    put(url, data, callback) {
        this.xhr.open("DELETE", url);
        this.xhr.setRequestHeader("Content-type", "application/json");

        this.xhr.onload = () => {
            if (this.xhr.status === 200) {
                callback(null, this.xhr.responseText);
            }
            else {
                callback("Hata var.", null);
            }
        }

        this.xhr.send(JSON.stringify(data));
    }

    delete(url, callback) {
        this.xhr.open("GET", url);

        this.xhr.onload = function() {
            if (this.status === 200) {
                callback(null, this.responseText);
            }
            else {
                callback("Hata var.", null);
            }
        }

        this.xhr.send();
    }
}

const request = new Request();

request.get("https://jsonplaceholder.typicode.com/albums/1", function(error, response) {
    if (error === null) {
        console.log(response);
    }
    else {
        console.log(error);
    }
})

request.post("https://jsonplaceholder.typicode.com/albums", {userId: 101, title: "Thriller Bark"}, function(error, response) {
    if (error === null) {
        console.log(response);
    }
    else {
        console.log(error);
    }
})

request.put("https://jsonplaceholder.typicode.com/albums/20", {userId: 101, title: "Tarkan Karma"}, function(error, response) {
    if (error === null) {
        console.log(response);
    }
    else {
        console.log(error);
    }
})

request.delete("https://jsonplaceholder.typicode.com/albums/20", function(error, response) {
    if (error === null) {
        console.log(response);
    }
    else {
        console.log(error);
    }
})