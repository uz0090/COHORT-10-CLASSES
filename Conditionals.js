//if statment
let age = 20;
if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

let score = 40;

if(score >= 70){
    console.log("Grade A");
}else if(score >= 60 && score < 70){ //60-69
    console.log("Grade B");
}else if(score >= 50 && score < 60){ //50-59
    console.log("Grade C");
}else{
    console.log("Grade F");
}


let signUpName = "Esther";
let signUpPassword = "1223456";

if(signUpName === "Esther" && signUpPassword === "12234567"){
    console.log(`Welcome ${signUpName}`);
}else if( signUpPassword !== "12234567"){
    console.log( "invalid password.");
}else if(signUpName !== "Esther" ){
    console.log("invalid username.");
}else {
    console.log("invalid credentials.");
}

let votersCard = true;
let citizen = true;

if(votersCard && citizen){
    console.log("You are eligible to vote");
}else if(!votersCard){
    console.log("Get a votersCard");
}else if(!citizen){
    console.log("Get the right citizenship");  
}else{
    console.log("You are not eligible to vote");
}


//Assignment portal

// Movie ticket

age = 15;

if(age < 12) {
    console.log("Ticket price: 1000");
}else if (age >= 12 && age <= 17){
    console.log("Ticket pricee: 1500");
}else {
    console.log("Ticket price: 2500");
}

//Temp

let temperature = 25;

if (temperature < 20) {
    console.log("Its cold.");
}else if (temperature >= 20 && temperature <= 30) {
    console.log("The temperature is warm");
}else {
    console.log("It is hot.");
}

//Delivery free calculatr

let orderAmount = 3000;

if (orderAmount >= 50000) {
    console.log("Free delivery.");
}else if (orderAmount >= 2000 && orderAmount <= 49999) {
    console.log("Delivery fee:1000");
}else{
    consle.log("Delivery fee: 2000");
}

//Employee

let salary = 10000;
let yearsOfService = 7;
let bonus = 0;

if (yearsOfService >= 10){
    bonus = salary * 0.20;
}else if (yearsOfService >= 5 && yearsOfService <= 9) {
    bonus =  salary * 0.10;
}else {
    bonus = 0;
}
console.log("Bonus amount: " + bonus);

//Water tank status

let waterLevel = 45;

if (waterLevel >= 0 && waterLevel <= 20) {
    console.log("Water level is low.");
}else if ("waterLevel >= 21 && waterLevel <= 70") {
    console.log("Water level is moderate.");
}else if ("waterLevel >= 71  && waterLevel <= 100."){
    console.log("Water tank is almost full.");
}else {
    console.log("invalid water level.");
}



let gender =   "male";

if(gender !== male){
    console.log(" You are not male");
}else if(gender !== female){
    console.log("You are not female");
}else {
    console.log("you are otherwise");
}
     