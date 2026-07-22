// let name = "Arun"
// console.log("Name:", name)

//type conversion
// let age = "35"
// console.log(typeof age);

// let age = 35
// console.log(typeof age);

// let age = Number("35")
// console.log(typeof age);

// console.log(Number("abc"))

// console.log(Number(""))
// console.log(Number(true))

// console.log(typeof String(true));
// console.log(String(true));

// let city //undefined (it is a datatype)
// let city = null //null is not a datatype

// console.log(String(undefined))

// console.log(Boolean(1))
// console.log(Boolean(2))
// console.log(Boolean("true"))
// console.log(Boolean("11"))
// console.log(Boolean("null"))
// console.log(Boolean(""))
// console.log(Boolean("NaN"))
// console.log(Boolean("undefined"))

//type coercion
// console.log(10+2)
// console.log("10" + 2) //output: 102 type: string 
// console.log("10" + 2+3)
// console.log("10" - 2)
// console.log("5" * 2)
// console.log("10" / 2)

//conditional statements
// let score = 50
// if(score > 40){
//     console.log("Passed")
// }
// else{
//     console.log("Failed");
// }

// let score = 30
// if(score >= 90){
//     console.log("A+");
// }
// else if(score >= 80){
//     console.log("A")
// }
// else if(score >= 70){
//     console.log("B+");
// }
// else if(score >= 60){
//     console.log("B");
// }
// else if(score >= 50){
//     console.log("C+");
// }
// else if(score >= 40){
//     console.log("C");
// }
// else{
//     console.log("Failed");
    
// }
// console.log("All the best!");

// //switch statement

// let month = 12 
// switch(month){
//     case 1:console.log("JAN");
//             break;
//     case 2:console.log("FEB");
//             break;
//     case 3:console.log("MAR");
//             break;
//     case 4:console.log("APR");
//             break;
//     case 5:console.log("MAY");
//             break;
//     case 6:console.log("JUN");
//             break;
//     case 7:console.log("JUL");
//             break;
//     case 8:console.log("AUG");
//             break;
//     case 9:console.log("SEP");
//             break;
//     case 10:console.log("OCT");
//             break;
//     case 11:console.log("NOV");
//             break;
//     case 12:console.log("DEC");
//             break;
//     default:console.log("Invalid")
    
// }

// score = 58
// switch(score > 0){
//     case score >= 90: console.log("A+");
//                     break;
//     case score >= 80: console.log("A");
//                     break;
//     case score >= 70: console.log("B+");
//                     break;
//     case score >= 60: console.log("B");
//                     break;
//     case score >= 50: console.log("C+");
//                     break;
//     case score >= 40: console.log("C");
//                     break;
//     case score < 40: console.log("Failed");
//                     break;
//     default: console.log("All the best");
//                     break;
    
// }

let day = "Monday"
switch(day){
    case "Monday": console.log("Start of the week");
                    break;
    case "Wednesday": console.log("Start of the week");
                    break;
    case "Friday": console.log("Start of the week");
                    break;
    case "Saturday": 
    case "Sunday": console.log("Start of the week");
                    break;
    default: console.log("Invalid week day");
                break;
}

