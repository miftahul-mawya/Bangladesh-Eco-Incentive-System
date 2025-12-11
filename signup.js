function signup(){
    let name=document.getElementById('signupName').value.trim();
    let email=document.getElementById('signupEmail').value.trim().toLowerCase();
    let pass=document.getElementById('signupPass').value.trim();
    if(!name||!email||!pass){
        document.getElementById('signupMsg').innerText='All fields required'; 
        return;
    }
    if(users.find(u=>u.email===email)){
        document.getElementById('signupMsg').innerText='Email already registered'; 
        return;
    }
    users.push({name,email,pass});
    localStorage.setItem('users',JSON.stringify(users));
    document.getElementById('signupMsg').innerText='Signup successful!';
    document.getElementById('signupName').value=''; 
    document.getElementById('signupEmail').value=''; 
    document.getElementById('signupPass').value='';
}
