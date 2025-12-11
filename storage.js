// storage.js → handles localStorage users & saved credentials
let users = JSON.parse(localStorage.getItem('users') || '[]');
let resetCodes = {};
let currentUser = null;

// predefined demo user
if(users.length === 0){
    users.push({
        name: "TrioTonic",
        email: "triotonic3@gmail.com",
        pass: "@triotonic3#3"
    });
    localStorage.setItem('users', JSON.stringify(users));
}
