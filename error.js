try {
    //COde that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); //This will cause an error
    console.log("This line will Not run.");
} catch (error) {
   //This will run if something goes wrong
    console.log("An error occupied: " + error.message);

}

console.log("The program continues here.")