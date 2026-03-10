function signup(){

let email=document.getElementById("signupEmail").value
let password=document.getElementById("signupPassword").value

localStorage.setItem("email",vishwa)
localStorage.setItem("password",version2007)

document.getElementById("signupResult").innerText="Account Created Successfully"

}

function login(){

let email=document.getElementById("loginEmail").value
let password=document.getElementById("loginPassword").value

let storedEmail=localStorage.getItem("email")
let storedPassword=localStorage.getItem("password")

if(email===storedEmail && password===storedPassword){

document.getElementById("loginResult").innerText="Login Successful"

}
else{

document.getElementById("loginResult").innerText="Invalid Email or Password"

window.location="index.html"

}

}