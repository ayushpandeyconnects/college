// ================= VARIABLES =================

let name = "Ayush Kumar Pandey";
const age = 18;
var city = "Mathura";
const email = "ayushpandeykma@gmail.com";
const rollNo = 21;

console.log(name);
console.log(age);
console.log(city);
console.log(email);
console.log(rollNo);


// ================= DATA TYPES =================

let a = 10;
let b = 10.5;
let text = "Hello JavaScript";
let isActive = true;
let value = null;
let x;

console.log(typeof a);
console.log(typeof b);
console.log(typeof text);
console.log(typeof isActive);
console.log(typeof value);
console.log(typeof x);


// ================= OPERATORS =================

let num1 = 20;
let num2 = 10;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
console.log(num1 % num2);


// ================= IF ELSE =================

let number = 10;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// ================= EVEN OR ODD =================

let n = 7;

if (n % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// ================= SWITCH =================

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid Day");
}


// ================= FOR LOOP =================

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// ================= WHILE LOOP =================

let i = 1;

while (i <= 10) {
    console.log(i);
    i++;
}


// ================= DO WHILE LOOP =================

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 10);


// ================= PRIME NUMBER =================

let primeNum = 17;
let isPrime = true;

if (primeNum <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < primeNum; i++) {
        if (primeNum % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log(isPrime ? "Prime Number" : "Not Prime");


// ================= PRIME NUMBERS 1 TO 100 =================

for (let num = 2; num <= 100; num++) {
    let prime = true;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            prime = false;
            break;
        }
    }

    if (prime) {
        console.log(num);
    }
}


// ================= SUM OF N NATURAL NUMBERS =================

let limit = 10;
let sum = 0;

for (let i = 1; i <= limit; i++) {
    sum += i;
}

console.log("Sum:", sum);


// ================= MULTIPLICATION TABLE =================

let tableNum = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${tableNum} x ${i} = ${tableNum * i}`);
}


// ================= FACTORIAL =================

let factNum = 5;
let factorial = 1;

for (let i = 1; i <= factNum; i++) {
    factorial *= i;
}

console.log("Factorial:", factorial);


// ================= FIBONACCI SERIES =================

let first = 0;
let second = 1;

for (let i = 1; i <= 10; i++) {
    console.log(first);

    let next = first + second;
    first = second;
    second = next;
}


// ================= REVERSE NUMBER =================

let reverseNum = 12345;
let reverse = 0;

while (reverseNum > 0) {
    let digit = reverseNum % 10;
    reverse = reverse * 10 + digit;
    reverseNum = Math.floor(reverseNum / 10);
}

console.log("Reverse:", reverse);


// ================= SUM OF DIGITS =================

let digitNum = 1234;
let digitSum = 0;

while (digitNum > 0) {
    digitSum += digitNum % 10;
    digitNum = Math.floor(digitNum / 10);
}

console.log("Digit Sum:", digitSum);


// ================= COUNT DIGITS =================

let countNum = 12345;
let count = 0;

while (countNum > 0) {
    count++;
    countNum = Math.floor(countNum / 10);
}

console.log("Total Digits:", count);


// ================= PALINDROME NUMBER =================

let palindromeNum = 121;
let original = palindromeNum;
let reversed = 0;

while (palindromeNum > 0) {
    let digit = palindromeNum % 10;
    reversed = reversed * 10 + digit;
    palindromeNum = Math.floor(palindromeNum / 10);
}

console.log(original === reversed ? "Palindrome" : "Not Palindrome");


// ================= ARMSTRONG NUMBER =================

let armNum = 153;
let temp = armNum;
let armSum = 0;
let digits = String(armNum).length;

while (temp > 0) {
    let digit = temp % 10;
    armSum += digit ** digits;
    temp = Math.floor(temp / 10);
}

console.log(armSum === armNum ? "Armstrong" : "Not Armstrong");


// ================= BREAK =================

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }

    console.log(i);
}


// ================= CONTINUE =================

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }

    console.log(i);
}


// ================= NESTED LOOP PATTERN =================

for (let i = 1; i <= 5; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}


// === STRINGS ===

let message = "JavaScript Programming";

console.log(message.length);
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.charAt(0));
console.log(message.indexOf("Script"));
console.log(message.includes("Java"));
console.log(message.slice(0, 10));
console.log(message.replace("JavaScript", "Python"));


// ================= FUNCTIONS =================

function greet() {
    console.log("Hello World");
}

greet();


function add(a, b) {
    return a + b;
}

console.log(add(10, 20));


// ================= ARROW FUNCTION =================

const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));


// ================= ARRAYS =================

let numbers = [10, 20, 30, 40, 50];

console.log(numbers);
console.log(numbers[0]);
console.log(numbers.length);


// ================= ARRAY METHODS =================

let fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.unshift("Grapes");
console.log(fruits);

fruits.shift();
console.log(fruits);


// ================= MAP =================

let values = [1, 2, 3, 4, 5];

let doubled = values.map(num => num * 2);

console.log(doubled);


// ================= FILTER =================

let evenNumbers = values.filter(num => num % 2 === 0);

console.log(evenNumbers);


// ================= REDUCE =================

let total = values.reduce((sum, num) => sum + num, 0);

console.log(total);


// ================= FOREACH =================

values.forEach(num => {
    console.log(num);
});


// ================= FIND =================

let found = values.find(num => num > 3);

console.log(found);


// ================= LARGEST AND SMALLEST ARRAY =================

let arr = [10, 50, 20, 5, 80, 30];

let largest = Math.max(...arr);
let smallest = Math.min(...arr);

console.log("Largest:", largest);
console.log("Smallest:", smallest);


// ================= OBJECTS =================

let student = {
    name: "Ayush Kumar Pandey",
    rollNo: 21,
    email: "ayushpandeykma@gmail.com",
    age: 18,
    course: "B.Tech CSE AIML"
};

console.log(student.name);
console.log(student.rollNo);
console.log(student.email);
console.log(student.age);
console.log(student.course);


// ================= OBJECT METHODS =================

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));


// ================= CLASSES =================

class Student {
    constructor(name, age, rollNo, email) {
        this.name = name;
        this.age = age;
        this.rollNo = rollNo;
        this.email = email;
    }

    display() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.rollNo);
        console.log(this.email);
    }
}

let student1 = new Student("Ayush Kumar Pandey", 18, 21, "ayushpandeykma@gmail.com");
student1.display();


// ================= DOM MANIPULATION =================

const heading = document.getElementById("heading");

if (heading) {
    heading.innerText = "Welcome to JavaScript";
}


// ================= QUERY SELECTOR =================

const paragraph = document.querySelector(".paragraph");

if (paragraph) {
    paragraph.style.color = "blue";
}


// ================= CHANGE TEXT =================

const changeTextBtn = document.getElementById("changeTextBtn");

if (changeTextBtn) {
    changeTextBtn.addEventListener("click", function () {
        const text = document.getElementById("jsText");

        if (text) {
            text.innerText = "Text Changed Successfully!";
        }
    });
}


// ================= CHANGE COLOR =================

const changeColorBtn = document.getElementById("changeColorBtn");

if (changeColorBtn) {
    changeColorBtn.addEventListener("click", function () {
        const text = document.getElementById("jsText");

        if (text) {
            text.style.color = "red";
        }
    });
}


// ================= DOM CALCULATOR =================

const addBtn = document.getElementById("addBtn");

if (addBtn) {
    addBtn.addEventListener("click", function () {
        let num1 = Number(document.getElementById("num1").value);
        let num2 = Number(document.getElementById("num2").value);

        document.getElementById("calculatorResult").innerText = num1 + num2;
    });
}

const subtractBtn = document.getElementById("subtractBtn");

if (subtractBtn) {
    subtractBtn.addEventListener("click", function () {
        let num1 = Number(document.getElementById("num1").value);
        let num2 = Number(document.getElementById("num2").value);

        document.getElementById("calculatorResult").innerText = num1 - num2;
    });
}

const multiplyBtn = document.getElementById("multiplyBtn");

if (multiplyBtn) {
    multiplyBtn.addEventListener("click", function () {
        let num1 = Number(document.getElementById("num1").value);
        let num2 = Number(document.getElementById("num2").value);

        document.getElementById("calculatorResult").innerText = num1 * num2;
    });
}

const divideBtn = document.getElementById("divideBtn");

if (divideBtn) {
    divideBtn.addEventListener("click", function () {
        let num1 = Number(document.getElementById("num1").value);
        let num2 = Number(document.getElementById("num2").value);

        if (num2 === 0) {
            document.getElementById("calculatorResult").innerText = "Cannot divide by zero";
        } else {
            document.getElementById("calculatorResult").innerText = num1 / num2;
        }
    });
}


// ================= CHECK EVEN OR ODD USING DOM =================

const checkBtn = document.getElementById("checkBtn");

if (checkBtn) {
    checkBtn.addEventListener("click", function () {
        let number = Number(document.getElementById("checkNumber").value);
        let result = document.getElementById("checkResult");

        if (number % 2 === 0) {
            result.innerText = "Even Number";
        } else {
            result.innerText = "Odd Number";
        }
    });
}


// ================= LOOP USING DOM =================

const loopBtn = document.getElementById("loopBtn");

if (loopBtn) {
    loopBtn.addEventListener("click", function () {
        let result = "";

        for (let i = 1; i <= 10; i++) {
            result += i + " ";
        }

        document.getElementById("loopResult").innerText = result;
    });
}


// ================= GREETING USING DOM =================

const greetBtn = document.getElementById("greetBtn");

if (greetBtn) {
    greetBtn.addEventListener("click", function () {
        let userName = document.getElementById("userName").value;

        document.getElementById("greetResult").innerText =
            "Hello " + userName + "!";
    });
}


// ================= ARRAY USING DOM =================

const arrayBtn = document.getElementById("arrayBtn");

if (arrayBtn) {
    arrayBtn.addEventListener("click", function () {
        let numbers = [10, 20, 30, 40, 50];

        document.getElementById("arrayResult").innerText =
            numbers.join(", ");
    });
}


// ================= OBJECT USING DOM =================

const objectBtn = document.getElementById("objectBtn");

if (objectBtn) {
    objectBtn.addEventListener("click", function () {
        let student = {
            name: "Ayush Kumar Pandey",
            rollNo: 21,
            email: "ayushpandeykma@gmail.com",
            course: "CSE AIML",
            university: "GLA University"
        };

        document.getElementById("objectResult").innerText =
            student.name + " | Roll No: " + student.rollNo + " | " + student.email + " | " + student.course + " | " + student.university;
    });
}


// ================= CLICK COUNTER =================

let clickCount = 0;

const clickBtn = document.getElementById("clickBtn");

if (clickBtn) {
    clickBtn.addEventListener("click", function () {
        clickCount++;

        document.getElementById("eventResult").innerText =
            "Button Clicked: " + clickCount;
    });
}