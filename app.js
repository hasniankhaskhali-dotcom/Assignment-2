let english = +prompt("Enter English Marks:");
let mathematics = +prompt("Enter Mathematics Marks:");
let physics = +prompt("Enter Physics Marks:");
let chemistry = +prompt("Enter Chemistry Marks:");
let computerScience = +prompt("Enter Computer Science Marks:");
let urdu = +prompt("Enter Urdu Marks:");
let islamiat = +prompt("Enter Islamiat Marks:");

let total = english + mathematics + physics + chemistry + computerScience + urdu + islamiat;
let average = total / 7;

let grade;

if (average >= 80){
    grade = "A+";
}else if(average >= 70){
    grade = 'A';
}else if(average >= 60){
    grade = 'B'
}else if(average >= 50){
    grade = 'C'
}else if(average >= 40){
    grade = 'D'
}else if(average){
    grade = 'Fail'
}
    
document.write(grade)
 