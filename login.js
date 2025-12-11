function login(){
    let email=document.getElementById('loginEmail').value.trim().toLowerCase();
    let pass=document.getElementById('loginPass').value.trim();

    let u=users.find(u=>u.email===email && u.pass===pass);
    if(u){
        currentUser=u;
        document.getElementById('dashName').innerText=u.name;
        showSection('dashboard');
        document.getElementById('loginMsg').innerText="";

        // Save Password
        if(document.getElementById("savePass").checked){
            localStorage.setItem("savedEmail", email);
            localStorage.setItem("savedPass", pass);
            alert("Your credentials are saved!");
        } else {
            localStorage.removeItem("savedEmail");
            localStorage.removeItem("savedPass");
        }
    } 
    else {document.getElementById('loginMsg').innerText='Invalid email or password';}
}
