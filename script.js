//1
// let point = 0;
// let question1 = prompt("2 + 2 = 4 Yes or No");
// let question2 = prompt("2 + 2 = 3 Yes or No");
// let question3 = prompt("2 + 2 = 5 Yes or No");
// let question4 = prompt("2 + 2 = 4 Yes or No");
// let question5 = prompt("2 + 2 = 7 Yes or No");

// if(question1 == "Yes" || question1 == "yes"){
//     point++;
// }


// if(question2 == "No" || question2 == "no"){
//     point++;
// }


// if(question3 == "No" || question3 == "no"){
//     point++;
// }


// if(question4 == "Yes" || question4 == "yes"){
//     point++;
// }


// if(question1 == "No" || question1 == "no"){
//     point++;
// }

// let array = [question1, question2, question3, question4, question5];
// for (let index = 0; index < array.length; index++) {
//     document.writeln("Answer " + (index + 1) + ": " + array[index] + "<br>");
// }

// document.writeln("<br>");
// document.writeln("You got " + point + " points");

// document.writeln("<br>");

//2

let fullname;
let check;

do {
    fullname = prompt("Enter your fullname: ");
    check = true;

    if (fullname === null)
    {
        alert("Enter your fullname");
        check = false;
    }
    else {

        for (let i = 0; i < fullname.length; i++) {
            let char = fullname[i];
            if (!((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z') || char === ' ' || char === '.')) {
                check = false;
                break;
            }
        }
        
    }

    if (!check) {
        alert("Only english letters, spaces and dots.");
    }

} while (!check);

document.writeln("All correct: " + fullname);
