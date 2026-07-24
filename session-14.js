//function
// function greet(){
//     console.log("Hello",name);
// }

//function with 1 parameter
// function greet(name){   
//     console.log("Hello",name);
// }
// greet("Adis"); //arguement
// greet("Arsha");

//function with multiple parameters
// function greet(fname, lname){   //name -> parameter
//     console.log("Hello",fname + " " + lname);
// }
// greet("Adis", "S"); 
// greet("Arsha", "Shaji");

//function with return value
// function add(a,b){
//     return a+b;
// }
// result = add(4,5)
// console.log("Sum: ", result);

// function add(a,b){
//     a += 10
//     b += 20
//     return a+b;
// }
// result = add(15,20)
// console.log("Sum: ", result)

//anonymous function or function expression
// const greetings = function(){
//     console.log("hello");}

//arrow function
// const greetings = () => {
//     console.log("Hello!");
// }
// greetings();

// const add = (a,b) => a + b;
// console.log("Result: ", add(4,5));

const add = (a,b) => {
    a += 10;
    b += 20;
    return a + b;
}
console.log("Result: ", add(4,5));

    


