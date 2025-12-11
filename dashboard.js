function calculateScore(){
    let t=Number(document.getElementById('treeCount').value);
    let g=Number(document.getElementById('gasCount').value);
    let e=Number(document.getElementById('elecCount').value);
    let r=Number(document.getElementById('recCount').value);
    let score=(t*0.35)+(g*0.20)+(e*0.25)+(r*200);
    document.getElementById('ecoScore').innerText=score.toFixed(2);
}

function logout(){
    currentUser=null;
    showSection('home');
}
