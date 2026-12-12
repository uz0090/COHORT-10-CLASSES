// function without param
function add(){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}
add()
//function with params
function add2(a, b){
    let c = a + b
    console.log(c)
}

add2(8,4)
add2(7,3)

function displayName(name){
    console.log(`Hello ${name}`)
}
displayName("Esther")
displayName("Adebimpe")
displayName("Gift")
displayName("Uzoma")
displayName("Michelle")
displayName("Opara")

//classwork

function add2(a, b){
let c = a + b;
let c1 = a - b;
let c2 = a * b;
let c3= a / b;
let c5 = a % b;
    console.log(c);
    console.log(c1);
    console.log(c2);
    console.log(c3);
    console.log(c5);
}
add2(2,3);

function greet(name){
    console.log(name)
    return `WELCOME TO OUR SITE DEAR${name}`
}

const greet = function(name) {
    return "Hi " + name;
}

console.log(greet("Esther"))
console.log(greet("Uzoma"))
console.log(greet("Titi"))

function ageChecker(age){
    if (age >=18){
        return "Ypu be Egbonnnn"
    }else {
        return "Small pikin"
    }
}

console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18))
console.log(ageChecker(24))

//Regular
function multiply(a,b) {return a * b;}

//Expression:
const multiply2 = function(a,b) {return a * b;};

//ARROW
const multiply3 = (a,b) => {return a *b};
//arrow funtion with one item
const oneline =  (name) => `Hi!!! ${name}`
//arrow funtions with one parameter
const double = (number) =>  2 * number

console.log(multiply3(3,4))
console.log(oneline("Samuel"))
console.log(double(4))

const grader =(score)=>{
    if(score>=70){
        return "Grade A"
    }else if(score>= 50){
        return "Grade B"
    }else if(score>= 30){
        return "Grade C"
    }else{
        return "Grade F"
    }
}

console.log(Grade(75))
console.log(Grade(2))
console.log(Grade(44))
console.log(Grade(60))


//globall scope
let schoolFees;
const payFees3 =()=>{
    schoolFees = 5000
    return  schoolFees
}
console.log(payFees())
console.log("this is school fees" + schoolFees)


//local scope
const payFees =()=>{
    let schoolFees2 = 5000
    return schoolFees2
}
console.log(payFees2())
