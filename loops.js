for (let i = 1; i <= 5; i++){
    console.log("i");
}

for(let y = 0; y <=12; y++){
    console.log("count: " + y);
}

for (let y =  0;  y <=20; y++){
    console.log(`2 * ${y} = ${y * 2}`);
}

let arrayOfNames = ["Esther", "john", "titi",];
console.log(arrayOfNames[0]);
console.log(arrayOfNames[1]);
console.log(arrayOfNames[2]);
console.log(arrayOfNames[3]);
console.log(arrayOfNames.length);
console.log(arrayOfNames);

for (let names = 0; names <=arrayOfNames.length; names++){
    console.log(arrayOfNames[names]);
}

//
let arrayOfItems = ["Rice", "Beans", "Garri", "Yam"]
console.log(`i need ${arrayOfItems[0]}`)
console.log(`i need ${arrayOfItems[1]}`)
console.log(`i need ${arrayOfItems[2]}`)
console.log(`i need ${arrayOfItems[3]}`)

for(let items = 0; items<arrayOfItems.length; items++){
    console.log(`i need ${arrayOfItems[items]}`)
}



//While loop
let attempts = 0;
while (attempts < 3) {
 console.log("Attempts number:" + (attempts + 1));
 attempts++;  
} 

let num = 1;
while (num <=5){
    console.log(num)
    num++
}

let number = 10
while(number >= 0){
    console.log(number)
    number--
}

let count = 1
while(count <=12){
    console.log(`5 x ${count} = ${5 * count}`)
    count++

}

let students = ["Esther", "Adebimpe", "Josh", "DOMININION",]
 let i = 0 
 while(i < students.length){
    console.log(students[i]);
    i++

 }