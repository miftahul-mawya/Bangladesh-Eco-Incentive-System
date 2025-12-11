// navigation
function showSection(id){
    ['home','login','signup','forgot','dashboard'].forEach(s=>{
        document.getElementById(s).classList.add('hide');
    });
    document.getElementById(id).classList.remove('hide');
}

// auto-fill saved credentials
window.onload = function() {
    let savedEmail = localStorage.getItem("savedEmail");
    let savedPass = localStorage.getItem("savedPass");

    if(savedEmail && savedPass){
        document.getElementById("loginEmail").value = savedEmail;
        document.getElementById("loginPass").value = savedPass;
        document.getElementById("savePass").checked = true;
    }
};
