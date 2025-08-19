document.getElementById('ajax').addEventListener('click', getAllUsers);

function getAllUsers() {
    const xhr = new XMLHttpRequest();

    xhr.open("GET", "users.json", true);

    xhr.onload = function () {
        let list = document.getElementById('users');

        if (this.status == 200) {
            const users = JSON.parse(this.responseText);

            users.forEach(function (user) {
                list.innerHTML +=
                `
                <tr>
                    <td>${user.username}</td>
                    <td>${user.from}</td>
                    <td>${user.title}</td>
                </tr>
                `
            })
        }
    }

    xhr.send();
}