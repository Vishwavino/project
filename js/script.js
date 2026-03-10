function calculateBMI(){

let height=document.getElementById("height").value/100
let weight=document.getElementById("weight").value

let bmi=(weight/(height*height)).toFixed(2)

document.getElementById("bmiResult").innerText="Your BMI: "+bmi

}

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault()

alert("Message Sent Successfully!")

})

document.getElementById("bookingForm").addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value
let age=document.getElementById("age").value
let phone=document.getElementById("phone").value
let plan=document.getElementById("plan").value

document.getElementById("bookingResult").innerText =
"Booking Confirmed! " + name + " ("+age+" yrs) selected " + plan + " membership."

})