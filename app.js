// Question 1: Variable Declarations and Initialization
// Variable initialization
let productName = "Laptop";
let price = 999.99;
let inStock = true;

console.log(productName, price, inStock);



// Question 2: Mathematical Operations
// Calculate and display:

// 1. Remainder calculation
var remainderResult = 27 % 4;
console.log(remainderResult);

// 2. Square using ** operator
var squareResult = 12 ** 2;
console.log( squareResult);

// 3. Increment 8 by 1 using ++
var num1 = 8;
num1++; // adds 1 to 8
console.log(num1);

// 4. Decrement 15 by 2 using -=
var num2 = 15;
num2 -= 2; // subtracts 2 from 15
console.log(num2);



// Question 3: String Concatenation and Case Conversion
// 1. Defining the string variables
var firstName = "alex";
var lastName = "SMITH";

// 2. Joining both names with a space in between
var fullName = firstName + " " + lastName;

// Hum pehle letter ko capital karenge aur index 1 se baaki poore naam ko chota kar denge
var properCaseName = fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();

// 4. Getting the total length of the full name
var nameLength = properCaseName.length;

console.log("Full Name (Proper Case):", properCaseName);
console.log("Total Character Length:", nameLength);



// Question 4: if-else Conditional Logic:
// Setting the initial temperature for testing
var temperature = 25;

// Checking the weather conditions
if (temperature > 30) {
    console.log("Hot day");
} 
else if (temperature >= 20 && temperature <= 30) {
    console.log("Pleasant day");
} 
else {
    console.log("Cold day");
}



// Question 5: Comparison Operators:
// 1. Checking strict equality (checks both value and data type)
var checkStrict = 15 === "15";
console.log(checkStrict);

// 2. Checking with AND operator
var checkAnd = (20 > 15) && (20 < 25);
console.log(checkAnd);

// 3. Checking with OR operator (not equal to and greater than)
var checkOr = (10 != 10) || (5 > 3);
console.log(checkOr);



// Question 6: Array Manipulation - Basics:
// 1. Initializing the colors array
var colors = ["red", "green", "blue"];

// 2. Adding yellow to the very end
colors.push("yellow");

// 3. Removing the first item (red) from the array
colors.shift();

// 4. Inserting purple at index 1 without deleting anything
colors.splice(1, 0, "purple");


console.log( colors);
console.log( colors.length);



// Question 7: Array Manipulation - splice():
// Starting array
var fruits = ["apple", "banana", "cherry", "date", "elderberry"];

// Yeh fruits array se banana, cherry, date ko nikal kar ek nayi array bana dega
var middleFruits = fruits.splice(1, 3);

// Ab hamari 'middleFruits' array ban gayi hai: ["banana", "cherry", "date"]
// Is nayi array par baaki ke operations perform karenge:

// Step 2: Remove "cherry" from the extracted items (cherry index 1 par hai ab)
middleFruits.splice(1, 1); 

// Step 3: Replace "date" with "dragonfruit" (date ab index 1 par aa chuka hai)
middleFruits.splice(1, 1, "dragonfruit");

console.log(fruits);
console.log(middleFruits);



// Question 8: for Loop - Number Sequence:
// Variable to store the sum of printed numbers
var totalSum = 0;

// Loop running from 1 to 10
for (var i = 1; i <= 10; i++) {
    
    // If number is 5, skip it using continue
    if (i === 5) {
        continue;
    }

    // If number is 8, stop the loop completely using break
    if (i === 8) {
        break;
    }
    
    console.log( i);
    
    // Adding the printed number to our total sum
    totalSum = totalSum + i;
}

console.log( totalSum);



// Question 9: Nested for Loop - Pattern:
// Outer loop handles the number of rows (5 lines in total)
for (var row = 1; row <= 5; row++) {
    var starLine = ""; // Har nayi line ke liye pehle empty text banayenge
    
    // Inner loop prints stars based on the current row number
    for (var col = 1; col <= row; col++) {
        starLine = starLine + "*"; // Har baar ek star add hoga
    }
    
    console.log(starLine);
}



// Question 10: String Methods - Search and Extract:
// The given sentence
var text = "The quick brown fox jumps over the lazy dog";


// 1. Finding where the word "fox" starts
var foxPosition = text.indexOf("fox");
console.log("Position of fox:", foxPosition);


// 2. Extracting "brown fox" (Starts at index 10, ends before index 19)
var extractedPhrase = text.slice(10, 19);
console.log("Extracted text:", extractedPhrase);


// 3. Checking if the sentence has the word "dog"
var hasDog = text.includes("dog");
console.log("Contains dog?:", hasDog);


// 4. Getting the specific letter at index 10
var charAtTen = text.charAt(10);
console.log("Character at position 10:", charAtTen);




// Question 11: String Replacement:
// Diya gaya sentence
var originalSentence = "I love JavaScript and JavaScript is awesome";


// Task 1: Pehle "JavaScript" ko "coding" se replace karna
var task1Result = originalSentence.replace("JavaScript", "coding");
console.log("Task 1 Result:", task1Result);


// Task 2: Saare "JavaScript" ko "JS" se replace karna
var task2Result = originalSentence.replaceAll("JavaScript", "JS");
console.log("Task 2 Result:", task2Result);


// Task 3: "awesome" ko uppercase "AWESOME" mein replace karna
var task3Result = originalSentence.replace("awesome", "AWESOME");
console.log("Task 3 Result:", task3Result);



// Question 12: Number Rounding and Formatting:
// Diya gaya number
var myNumber = 123.456789;

// 1. Round to 2 decimal places
var roundedTwoPlaces = myNumber.toFixed(2);
console.log("2 Decimal Places:", roundedTwoPlaces);

// 2. Round to nearest integer
var nearestInteger = Math.round(myNumber);
console.log("Nearest Integer:", nearestInteger);

// 3. Get the floor value
var floorValue = Math.floor(myNumber);
console.log("Floor Value:", floorValue);

// 4. Get the ceiling value
var ceilValue = Math.ceil(myNumber);
console.log("Ceiling Value:", ceilValue);

// 5. Format to show exactly 4 decimal places
var formattedFourPlaces = myNumber.toFixed(4);
console.log("4 Decimal Places:", formattedFourPlaces);



// Question 13: Random Number Generation:
// Task 1: 1 se 100 tak ka random integer (inclusive)
var randomNumber1to100 = Math.floor(Math.random() * 100) + 1;
console.log("Random 1-100:", randomNumber1to100);


// Task 2: 0 aur 1 ke beech ka decimal number (3 decimal places tak)
var randomDecimal = Math.random().toFixed(3);
console.log("Random Decimal (3 places):", randomDecimal);


// Task 3: 50 se 75 tak ka random number (inclusive)
// Formula: (75 - 50 + 1) = 26

var random50to75 = Math.floor(Math.random() * 26) + 50;
console.log("Random 50-75:", random50to75);



// Question 14: Type Conversion:
// 1. String "123" ko number me convert karna
var strNum = "123";
var convertedNum = parseInt(strNum);
console.log(convertedNum); // Output: 123


// 2. String "45.67" ko decimal (float) me convert karna
var strFloat = "45.67";
var convertedFloat = parseFloat(strFloat);
console.log(convertedFloat); // Output: 45.67


// 3. Number 789 ko string me convert karna
var num = 789;
var convertedString = num.toString();
console.log(convertedString); // Output: "789"


// 4. "true" ko boolean me convert karke uska type check karna
var strBool = "true";
var convertedBool = (strBool === "true"); // Yeh string ko sahi boolean true me badal dega
var checkType = typeof convertedBool;
console.log(checkType); // Output: boolean



// Question 15: Date and Time Operations:
// Pehle current date aur time ka ek object banaya
var today = new Date();

// 1. Year, Month (0-11), aur Day nikaalna
var currentYear = today.getFullYear();
var currentMonth = today.getMonth(); // Yeh 0-11 ke beech aayega
var currentDay = today.getDate();

console.log("Year:", currentYear);
console.log("Month:", currentMonth);
console.log("Day:", currentDay);


// 2. Hours nikaalna (24-hour format me)
var currentHours = today.getHours();
console.log("Hours (24h format):", currentHours);


// 3. Date ko "YYYY-MM-DD" format me banana
// Note: Month me +1 isliye karte hain kyunki coding me month 0 se start hota hai, par display normal 1-12 karna hota hai
var formattedDate = currentYear + "-" + (currentMonth + 1) + "-" + currentDay;
console.log("Formatted Date:", formattedDate);


// 4. December 25, 2024 ki specific date banana
// JavaScript me December ka month number 11 hoga (kyunki 0 se start hota hai)
var specialDate = new Date(2024, 11, 25);
console.log("Specific Date:", specialDate);



// Question 16: Function - Basic Calculator:
// Calculator function banana
function calculate(num1, num2, operator) {
    // Switch case se check karenge ki kaunsa operator mila hai
    switch (operator) {
        case "+":
            return num1 + num2;
        
        case "-":
            return num1 - num2;
        
        case "*":
            return num1 * num2;
        
        case "/":

            if (num2 === 0) {
                return "Error: Division by zero";
            }
            return num1 / num2;
        
        default:
            return "Invalid Operator"; // Agar koi galat sign de de
    }
}

console.log(calculate(10, 5, "+"));  // Output: 15
console.log(calculate(20, 4, "/"));  // Output: 5
console.log(calculate(8, 0, "/"));   // Output: "Error: Division by zero"
console.log(calculate(6, 3, "*"));   // Output: 18



// Question 17: Function - Local vs Global Variables:
// Pehle function se baahar ek global variable banaya
var globalCounter = 0;

function incrementCounter() {
    var globalCounter = 0; 
    
    // 1. Local variable ko increment kiya
    globalCounter++; 
    
    // 2. Baahar wale GLOBAL variable ko increment kiya (window object ka use karke)
    window.globalCounter++; 
    
    console.log("Function ke andar - Local Counter:", globalCounter);
    console.log("Function ke andar - Global Counter:", window.globalCounter);
    console.log("-----------------------------------------");
}

// Sawal ke mutabiq function ko do dafa (twice) call karna hai
console.log("--- Pehli Dafa Call Kiya ---");
incrementCounter();

console.log("--- Dusri Dafa Call Kiya ---");
incrementCounter();

console.log("Function se baahar - Final Global Counter:", globalCounter);



// Question 18: switch Statement - Day of Week:
// Hafte ka din check karne ke liye function banaya
function getDayName(dayNumber) {
    var dayName;

    // switch statement se har number ko check karenge
    switch (dayNumber) {
        case 0:
            dayName = "Sunday";
            break;
        case 1:
            dayName = "Monday";
            break;
        case 2:
            dayName = "Tuesday";
            break;
        case 3:
            dayName = "Wednesday";
            break;
        case 4:
            dayName = "Thursday";
            break;
        case 5:
            dayName = "Friday";
            break;
        case 6:
            dayName = "Saturday";
            break;
        default:
            dayName = "Invalid Day Number"; // Agar number 0-6 ke baahar ho
    }

    return dayName;
}

console.log(getDayName(0)); // Output: Sunday
console.log(getDayName(3)); // Output: Wednesday
console.log(getDayName(6)); // Output: Saturday
console.log(getDayName(9)); // Output: Invalid Day Number



// Question 19: while Loop - Countdown:
// PART 1: Countdown Timer

// Ginti 10 se shuru karne ke liye variable banaya
var counter = 10; 

// Jab tak counter 1 se bada ya barabar hai, loop chalega
while (counter >= 1) {
    console.log(counter); // Current number print karega
    counter--; // Ek number kam karega (10 se 9, phir 8...)
}

// Loop khatam hone ke baad blast off print hoga
console.log("Blast off!"); 

// PART 2: Factorial of 5

var num = 5;         // Jis number ka factorial chahiye
var factorial = 1;   // Answer store karne ke liye variable

// Jab tak num 1 se bada hai, loop chalega
while (num > 1) {
    factorial = factorial * num; // multiply karte jayenge
    num--; // number ko kam karte jayenge
}

console.log("Factorial of 5 is:", factorial); // Output: 120



// Question 20: do...while Loop - User Input Simulation:
// Sawal ke mutabiq khali password ka variable banaya
var enteredPassword = ""; 

// User ke koshishon (attempts) ko ginne ke liye counter
var attempts = 0; 

console.log("--- Password Simulation Started ---");

do {
    // Har chakkar me koshish ka number 1 badhega
    attempts++; 
    
    // Yahan hum alag-alag koshishein simulate kar rahe hain
    if (attempts === 1) {
        enteredPassword = "wrongPass1";
    } else if (attempts === 2) {
        enteredPassword = "helloWorld";
    } else if (attempts === 3) {
        // Maan lete hain teesri dafa me user ne sahi password likh diya!
        enteredPassword = "secret123"; 
    }
    
    console.log("Attempt " + attempts + ": Entered password is '" + enteredPassword + "'");

    // Loop tab tak chalega jab tak password galat ho AUR attempts 5 se kam hon
} while (enteredPassword !== "secret123" && attempts < 5);

// Loop se baahar aane ke baad check karenge ki success hui ya block
if (enteredPassword === "secret123") {
    console.log("Access Granted! Login successful on attempt number " + attempts + ".");
} else {
    console.log("Access Denied! You have reached maximum (5) attempts.");
}



// Question 21: Array Methods with for Loop:
// Diya gaya array
var numbers = [12, 45, 78, 23, 56, 89, 34];

// 1. Array me se sabse bada (Maximum) number dhoodna
var maxNum = numbers[0]; // Shuru me pehle number ko max maan liya

for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxNum) {
        maxNum = numbers[i]; // Agar koi bada number mila to use save kar liya
    }
}
console.log("Maximum Value:", maxNum);

// 2. Average nikaalna
var totalSum = 0;

for (var i = 0; i < numbers.length; i++) {
    totalSum = totalSum + numbers[i]; // Saare numbers ko jama kiya
}

var average = totalSum / numbers.length; // Total sum ko elements ki tadad se divide kiya
console.log("Average:", average);

// 3. 50 se bade numbers ka naya array banana
var filteredNumbers = []; // Khali array banaya

for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        filteredNumbers.push(numbers[i]); // Agar number 50 se bada hai to push kiya
    }
}
console.log("Numbers greater than 50:", filteredNumbers);
 
// 4. Array ko bina reverse() method ke ulta karna
var reversedArray = [];

// Loop ko aakhir se shuru kiya (numbers.length - 1) aur 0 tak le kar aaye
for (var i = numbers.length - 1; i >= 0; i--) {
    reversedArray.push(numbers[i]);
}
// Original array ko naye reversed array se badal diya
numbers = reversedArray; 
console.log("Reversed Array:", numbers);



// Question 22: Event Handling Simulation:
// Function ka naam lazmi handleClick rakhna hai
function handleClick() {
    // 1. Input field se value nikaalna
    var inputElement = document.getElementById("username");
    var nameValue = inputElement.value;

    // 2. Check karna ki input khali hai ya nahi
    if (nameValue === "") {
        alert("Please enter your username!"); // Khali hone par alert
    } else {
        // 3. Greeting paragraph me welcome message dikhana
        var greetingParagraph = document.getElementById("greeting");
        greetingParagraph.innerText = "Welcome, " + nameValue + "!";
        
        // 4. Greeting ke baad input field ko wapas khali (reset) karna
        inputElement.value = "";
    }
}




// Question 23: Form Validation Function:
// Function ka naam validateForm rakha aur do parameters diye
function validateForm(email, password) {
    
    // 1. Email check karna ki usme '@' hai ya nahi
    if (email.indexOf("@") === -1) {
        console.log("Error: Invalid email format. Missing '@' symbol.");
        return false;
    }
    
    // 2. Password ki length check karna
    if (password.length < 8) {
        console.log("Error: Password must be at least 8 characters long.");
        return false;
    }
    
    // Agar dono checks paas ho gaye, to true return karenge
    return true;
}

console.log("--- Test Case 1: Both Correct ---");
var result1 = validateForm("user@example.com", "securePass123");
console.log("Result 1:", result1); // Output: true


console.log("\n--- Test Case 2: Wrong Email (No @) ---");
var result2 = validateForm("userexample.com", "securePass123");
console.log("Result 2:", result2); // Output: false + Error message


console.log("\n--- Test Case 3: Short Password ---");
var result3 = validateForm("user@example.com", "12345");
console.log("Result 3:", result3); // Output: false + Error message




// Question 24: Temperature Converter:
// Function ka naam convertTemperature rakha aur do parameters diye
function convertTemperature(temp, unit) {
    var result;

    // Agar unit C hai to Celsius ko Fahrenheit me badlein
    if (unit === "C" || unit === "c") {
        result = (temp * 9 / 5) + 32;
    } 
    // Agar unit F hai to Fahrenheit ko Celsius me badlein
    else if (unit === "F" || unit === "f") {
        result = (temp - 32) * 5 / 9;
    } 
    // Agar koi galat unit de de
    else {
        return "Invalid Unit";
    }

    // Answer ko 1 decimal place tak set karke return karna
    return result.toFixed(1);
}

console.log("--- Celsius to Fahrenheit ---");
var test1 = convertTemperature(37, "C");
console.log("37°C in Fahrenheit:", test1); // Output: 98.6

console.log("\n--- Fahrenheit to Celsius ---");
var test2 = convertTemperature(100, "F");
console.log("100°F in Celsius:", test2); // Output: 37.8



// Question 25: Shopping Cart Array Operations:
// Sabse pehle sawal ke mutabiq khali cart array banaya
var cart = [];

// 1. Cart me naya item object add karne ka function
function addItem(name, price) {
    var item = {
        name: name,
        price: price
    };
    cart.push(item);
}

// 2. Name ke zariye item ko cart se remove karne ka function
function removeItem(name) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart.splice(i, 1); // Milne par us index se 1 item delete kar diya
            break; // Item mil gaya to loop se baahar aa gaye
        }
    }
}

// 3. Saare items ki total price calculate karne ka function
function calculateTotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price; // Har item ki price jama karte gaye
    }
    return total;
}

// 4. Total par discount apply karne ka function
function applyDiscount(percent) {
    var totalAmount = calculateTotal(); // Pehle total nikaala
    var discountAmount = (totalAmount * percent) / 100; // Discount amount nikala
    var finalPrice = totalAmount - discountAmount; // Total me se discount minus kiya
    return finalPrice;
}

// 5. Sirf items ke names ka naya array return karne ka function
function listItems() {
    var namesArray = [];
    for (var i = 0; i < cart.length; i++) {
        namesArray.push(cart[i].name); // Sirf name ko naye array me push kiya
    }
    return namesArray;
}

console.log("--- Items Add Karte Hain ---");
addItem("Mobile", 50000);
addItem("Headphones", 3000);
addItem("Cover", 500);
console.log("Current Item Names:", listItems()); // Output: ["Mobile", "Headphones", "Cover"]

console.log("\n--- Total aur Discount ---");
console.log("Total Bill:", calculateTotal()); // Output: 53500
console.log("Bill after 10% Discount:", applyDiscount(10)); // Output: 48150

console.log("\n--- Item Remove Karte Hain ---");
removeItem("Headphones"); // Headphones ko remove kiya
console.log("Remaining Items:", listItems()); // Output: ["Mobile", "Cover"]
console.log("New Total Bill:", calculateTotal()); // Output: 50500


