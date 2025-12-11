function sendCode(){
    let email=document.getElementById('forgotEmail').value.trim().toLowerCase();
    let u=users.find(u=>u.email===email);
    if(!u){document.getElementById('forgotMsg').innerText='Email not registered'; return;}
    let code=Math.floor(100000+Math.random()*900000);
    resetCodes[email]=code;
    alert('Reset code sent: '+code); // simulate email
    document.getElementById('forgotMsg').innerText='Reset code sent to your email';
}

function resetPassword(){
    let email=document.getElementById('forgotEmail').value.trim().toLowerCase();
    let code=document.getElementById('resetCode').value.trim();
    let newPass=document.getElementById('newPass').value.trim();
    if(resetCodes[email]!=code){document.getElementById('forgotMsg').innerText='Invalid code'; return;}
    let u=users.find(u=>u.email===email);
    if(u){u.pass=newPass; localStorage.setItem('users',JSON.stringify(users)); document.getElementById('forgotMsg').innerText='Password reset successful!';}
    delete resetCodes[email];
    document.getElementById('resetCode').value=''; 
    document.getElementById('newPass').value='';
}
