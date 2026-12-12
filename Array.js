let student = ["ADA", "BENJAMIN", "BRUNO", "JETIN",];


console.log(students[0]);  //"ADA"           (FIRST ITEM)
console.log(student[2]);   //"BNEJAMIN"      (THIRD ITEM)
console.log(students[4]);  //"JETIN"  (LAST ITEM)

//length: how many item are in the array
console.log(students.length + 1) //"Emeka"
console.log(students[4])

//array methods
//methods are inbuilt function that is used to manipulate a (data type)
//push() - adds an item to the end of an array
students.push("femi");
console.log(students);

//pop() - removes the last item in an array
students.pop();
console.log(students);

//shift - removes the first item from the array
students.unshift("ola");

//higher order array methods
//foreach
let fruits = ["MANGO", "BANANA", "PAWPAW", "ORANGE",];

//print each fruit
fruits.function(function (fruit){
    console.log("i love" + fruit);
});
fruits.forEach((fruit) => {
    console.log("i like" + fruit)
});

let arrowOfNums = [1, 2, 3, 4, ]
arrowOfNums.forEach((num) => {
    console.log(num * 2);
})

//Map
let arrowyOfNums = [40, 50, 80, 90,]
doubledNums = arrowOfNums.map((num) => {
    return num * 2;
});
console.log(doubleNums);

let prices = [500, 1200, 888, 3000,];
//add 10% VAT to every price
let pricesWithVAT = prices.map(function(prices) {
    return prices * 1.1;
});

console.log(prices);
console.log(pricesWithVAT);

//FILTER
const  studentScores = [22, 33, 50, 85, 40, 46, 70,];
//filterout scores greater than or equal 70
const passingScores = studentScores.filter(function(passingScores) {
    return passingScores >= 70;
});
console.log(passingScores);

const failingScores = studentScores.filter((score) => score < 70)
console.log(failingScores);

//FIND
//find first student who
let  topStudents = studentScores.find(s => s > 70);
console.log(topStudents);

//FIND INDEX
let topStudentIndex = studentScores.findIndex(s => s >70);
console.log(topStudentIndex);






let myNumbers = ["10", "15", "20", "25", "30", "35", "40", "45", "50",];

console.log("first number:", myNumbers[o])
console.log("last number", myNumbers[myNumbers.length - 1]);

myNumbers.push(55);

myNumbers.shift();

myNumbers.unshift(5);

console.log("5. Numbers multiplied by 3:");
myNumbers.forEach(num => console.log(num * 3));

const doubled = myNumbers.map(num => num * 2);
console.log("6 New array (numbers * 2):", doubled);

const greaterThan25 = myNumbers.filter(num => num > 25);
console.log("7. Numbers greater than 25:", greaterThan25);

const greaterThan30 = myNumbers.find(num => num > 30);
console.log("8, First number greater than 30:", firstGreaterThan30);

const indexGreaterThan30 =  myNumbers.findIndex(num => num > 20);
console.log("9. Index of first number greater than 30:", indexGreaterThan30);


console.log("final original array:", myNumbers);
console.log("length of final array:", myNumbers.length);