/* [Q1] Swap Two Variables
 You are working on an e-commerce website that allows users to switch between two
 selected products for comparison. When a user clicks the "Swap" button, the two
 selected products should exchange their positions.*/

    let x=10;
    let y=20;
    [x, y] = [y, x];
    console.log(x);
    
 //---------------------------------------------------------------------------------    
/* [Q2] Check if a Number is Odd or Even

You are developing a ticketing system for an event. Each ticket has a unique serial
number, and the event organizers want to split attendees into two sections:

Even-numbered tickets → Assigned to "Section A"

Odd-numbered tickets → Assigned to "Section B"

Write a function that checks if a ticket number is even or odd and assigns the attendee
to the correct section.*/

function odd_even(num){
    if( num%2 !== 0){
        console.log("number is odd")
    }
    else{
        console.log("number is even")
    }
}
odd_even(5)

//--------------------------------------------------------------------------------------
/* [Q3] Factorial of a Number

You are developing a fitness app that calculates the number of possible workout
routines a user can create. The user selects n different exercises, and they can arrange
them in any order for their workout session.
Since the number of possible arrangements (permutations) of n exercises is calculated
using factorial (n!), you need to implement a function to compute the factorial of a given
number.

Write a function that calculates the factorial of a number to determine how many
different workout sequences a user can create.*/

function traning(x){
    if(x<0){
        return("error")
    }
    if (x === 0||x === 1){
        return 1;
    }
    else {
        return x*traning(x-1);
    }
}
console.log(traning(5));

//-----------------------------------------------------------------------------------
/* [Q4] Palindrome Check

A security team is developing an encryption system and wants to ensure that
usernames used for account creation aren't palindromes, as part of their security policy.
They ask you to write a function that verifies if a given username is a palindrome before
allowing it to be used.*/ 

let word = "L e s0sel ";

const palindrome=(input) => {
  let str= input.toString().toLowerCase().replace(/[^a-z0-9]/gi, '');

  for (let i=0;i<str.length/2;i++) {
    if (str[i] !== str[str.length-1 - i]) return false; 
  }
  return true;
};
if (palindrome(word)) {
  console.log("palindrom");
} else {
  console.log("not a palindrom");
}
//----------------------------------------------------------------------------------------
/* [Q5] Find the Largest of Three Numbers
You're working on a dashboard for an online store where managers need to
quickly compare sales numbers from different regions. You need to write a function
that finds the largest sales number from three different regions to highlight the
top-performing one. */

function largest_number(a,b,c){
    if(a>b&&a>c){
        console.log(a);
    }
    if(c>a&&c>b){
        console.log(c);
    }
    if(b>a&&b>c){
        console.log(b);
    }
}
largest_number(10,3,1)
//------------------------------------------------------------------------------------------
/* [Q6] Fibonacci Sequence
You are working on a fitness app where users can track their progress over time. One
feature you are asked to implement is a motivational tracker that displays the Fibonacci
sequence up to a given number of days to encourage users to increase their daily step
count in a gradual pattern. */
const fib = n => {
  let a = 0, b = 1;
  while (n--) [a, b] = [b, a + b];
  return a;
};
console.log(fib(6))//0 1 1 2 3 5 [8]
//------------------------------------------------------------------------------------------
/* [Q7] Sum of Digits
A loyalty program calculates rewards by summing the digits of a customer’s purchase
ID. Implement a function to compute the sum of digits of a number. */

function sum(q,r){
    return q+r;
}
console.log(sum(5,10))
//--------------------------------------------------------------------------------------------
/* [Q8] Check Prime Number

You are building a security system that generates unique access codes. To enhance
security, only prime numbers are allowed as valid access codes. You need to write a
function to check whether a given number is prime before assigning it as an access
code. */
const isPrime = n => {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
};
console.log(isPrime(2))
//---------------------------------------------------------------------------------------------
/* [Q9] Reverse a String
You are building a text-based puzzle game where players must guess a word, but the
game displays the word in reverse to make it more challenging. You need to write a
function that reverses a given string before showing it to the player. */

let word1="osama"
for(let w=word1.length-1;w>=0;w--){
    console.log(word1[w]);
}
//----------------------------------------------------------------------------------------------
/* [Q10] Find the Factorial of a Number Using a Loop
You are developing a mathematics learning app that helps students understand
factorials. One of the features requires calculating the factorial of a given number to
generate practice problems and verify student answers. */

function fact(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
        console.log(i +"!="+result);
    }
    return result;
}
fact(4);
//------------------------------------------------------------------------------------------
/* [Q11] Find the GCD of Two Numbers

A data compression algorithm needs to determine the greatest common divisor (GCD)
of two numbers. Implement a function to compute the GCD.*/
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
console.log(gcd(18,4))
//--------------------------------------------------------------------------------------------
/* [Q12] Check if a Number is Perfect

A cybersecurity system analyzes numbers to detect patterns in encrypted data. One of
the checks involves identifying perfect numbers, which have special mathematical
properties. Implement a function to check if a number is perfect.*/
function isperfect(n) {
  if (n<= 1) return false;

  let sum = 0;
  for (let i=1; i<=n/2;i++) {
    if (n%i === 0) {
      sum += i;
    }
  }
  return sum === n;
}
console.log(isperfect(6))
//--------------------------------------------------------------------------------------------
/* [Q13] Find the LCM of Two Numbers

A scheduling system for a transportation company needs to determine when two
different bus routes will arrive at a station simultaneously. To achieve this, the system
calculates the least common multiple (LCM) of the time intervals of the two bus routes. */
function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
//---------------------------------------------------------------------------------------------\
/* 14. Remove Duplicates from an Array
A contact management system allows users to import phone numbers from different
sources. To avoid duplicate entries in the contact list, the system must remove
duplicate numbers before saving them.
*/
function uniq(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (res.indexOf(arr[i]) === -1) {
      res.push(arr[i]);
    }
  }
  return res;
}
console.log(uniq([1, 2, 2, 3, 4, 4, 5]));
//--------------------------------------------------------------------------------------------
/* 15. Sum of Elements in an Array
You are building an online store's shopping cart feature. The system needs to calculate
the total price of all items in the cart, where each item has a specific price. Implement a
function to calculate the sum of the item prices in the cart.
*/
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}
console.log(sum([10, 20, 30, 40]));
//--------------------------------------------------------------------------------------------
/* 16. Find the Maximum Number in an Array
You are developing a fitness tracking app where users log their daily steps. The app
needs to identify the day with the highest number of steps so that users can track their
best performance. Implement a function to find the largest number of steps from the
array of daily steps.
*/
function max(arr) {
  let maxNum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > maxNum) {
      maxNum = arr[i];
    }
  }
  return maxNum;
}
console.log(max([30,15,23]));
//--------------------------------------------------------------------------------------------
/* 17. Find the Minimum Number in an Array
You are building a budgeting application where users input their monthly expenses. The
app needs to identify the month with the lowest expenditure to help users track and
improve their spending habits. Implement a function to find the smallest amount spent
in an array of monthly expenses.
*/
function min(arr) {
  let minNum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < minNum) {
      minNum = arr[i];
    }
  }
  return minNum;
}
console.log(min([15, 12, 18, 11]));
//--------------------------------------------------------------------------------------------
/* 18. Find the Common Elements Between Two Arrays
You are working on a recommendation system for a movie streaming platform. Users
create two different watchlists, and the platform needs to suggest movies that appear
in both watchlists. Implement a function to find the common movies between the two
lists.
*/
function common(arr1, arr2) {
  let res = [];
  for (let i = 0; i < arr1.length; i++) {
    if (arr2.indexOf(arr1[i]) !== -1 && res.indexOf(arr1[i]) === -1) {
      res.push(arr1[i]);
    }
  }
  return res;
}
console.log(common(["osama", "ghassan", "habash"], ["habash", "ali", "ghassan"]));
//--------------------------------------------------------------------------------------------
/* 19. Count the Occurrences of a Value in an Array
You are developing an inventory management system for a warehouse. The system
needs to track how many times a specific product appears in the stock list to determine
inventory levels. Implement a function to count how many times a product ID appears
in the inventory array.
*/
function count(arr, val) {
  let c = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) {
      c++;
    }
  }
  return c;
}
console.log(count([101, 102, 101, 103, 101], 101));
//--------------------------------------------------------------------------------------------
/* 20. Find the Index of an Element in an Array
You are building a music playlist app where users can create playlists by adding songs.
The app needs to find the position of a specific song in the playlist.Implement a
function to find the index of a song based on its title in the playlist array.
*/
function findIndex(arr, val) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) {
      return i;
    }
  }
  return -1;
}
console.log(findIndex(["SongA", "SongB", "SongC"], "SongB"));
//--------------------------------------------------------------------------------------------
/* 21. Sort an Array in Ascending Order
You are developing a task management app where users can prioritize tasks based on
their deadlines. The app needs to sort tasks in ascending order of their due dates.
Implement a function to sort an array of deadlines in ascending order.
*/
function sortSmall(arr) {
  return arr.sort((a, b) => a - b);
}
console.log(sortSmall([5, 2, 8, 1, 3]));
//--------------------------------------------------------------------------------------------
/* 22. Convert a String to an Array
You are building a text analysis tool where users can analyze the individual characters
of a given string. The tool needs to convert a string into an array of characters for
further processing. Implement a function to split a string into an array of characters.
*/
function makeArray(txt) {
  return txt.split('');
}
console.log(makeArray("hello"));
//--------------------------------------------------------------------------------------------
/* 23. Join an Array into a String
You are working on a messaging app where users can send text messages composed of
individual characters. The app needs to convert an array of characters into a single
string to display the message. Implement a function to join an array of characters into a
string.
*/
function makeStr(arr) {
  return arr.join('');
}
console.log(makeStr(['h', 'e', 'l', 'l', 'o']));
//--------------------------------------------------------------------------------------------
/* 24. Find the Length of a String
You are developing a user profile page where users can enter their bio. The app needs
to check the length of the bio text to ensure it meets the required character limit.
Implement a function to find the length of the bio string.
*/
function checkLen(txt) {
  return txt.length;
}
console.log(checkLen("this is my bio"));
//--------------------------------------------------------------------------------------------
/* 25. Convert a String to Uppercase
You are working on a blog platform where users can highlight titles by converting them
to uppercase for better visibility. The app needs to convert a title string to uppercase for
display. Implement a function to convert a string to uppercase.
*/
function toBig(txt) {
  return txt.toUpperCase();
}
console.log(toBig("my blog title"));
//--------------------------------------------------------------------------------------------
/* 26. Convert a String to Lowercase
You are working on search functionality for an e-commerce website. Users can search
for products by name, and the search should be case-insensitive. The app needs to
convert the product names and search terms to lowercase before comparing them.
Implement a function to convert a string to lowercase.
*/
function toSmall(txt) {
  return txt.toLowerCase();
}
console.log(toSmall("TeST PRoDuCt"));
//--------------------------------------------------------------------------------------------
/* 27. Check if a String Contains a Substring
You are building a content moderation system for a social media platform. The system
needs to check if a user's post contains any inappropriate words. Implement a function
to check if a post contains a specific word or phrase.
*/
function hasWord(str, word) {
  return str.includes(word);
}
console.log(hasWord("this post is nice", "nice"));
//--------------------------------------------------------------------------------------------
/* 28. Remove Whitespace from a String
You are building a user registration form where users can enter their name. Sometimes,
users might accidentally add extra spaces before or after their input. The app needs to
remove any unnecessary spaces from the beginning and end of the input. Implement a
function to trim the whitespace from a string.
*/
function clean(txt) {
  return txt.trim();
}
console.log(clean("   osama   "));
//--------------------------------------------------------------------------------------------
/* 29. Get the Character at a Specific Index in a String
You are developing a text-based game where players enter commands, and
the system needs to read specific characters from the user's input. The app needs to
get the character at a specific index in the string. Implement a function to retrieve the
character at a given index.
*/
function getChar(str, i) {
  return str[i];
}
console.log(getChar("command", 3));
//--------------------------------------------------------------------------------------------
/* 30. Check if a String Starts with a Specific Substring
You are working on an email validation system for a registration form. The
system needs to check if the email address starts with a specific domain (e.g.,
"user@"). Implement a function to check if the email string starts with a specific
substring.
*/
function startsWith(str, start) {
  return str.startsWith(start);
}
console.log(startsWith("user@example.com", "user@"));
//--------------------------------------------------------------------------------------------
/* 31. Check if a String Ends with a Specific Substring
You are developing a file upload feature for a website, and the system needs to check if
the uploaded file name ends with a specific file extension (e.g., ".jpg"). Implement a
function to check if a string ends with a specific substring.
*/
function endsWith(str, end) {
  return str.endsWith(end);
}
console.log(endsWith("photo.jpg", ".jpg"));
//--------------------------------------------------------------------------------------------
/* 32. Extract a Substring from a String
You are building a messaging app, and the system needs to display a preview of the
message content. The app should extract and show only the first few characters of the
message for preview purposes. Implement a function to extract a substring from a
string.
*/
function shortMsg(msg, num) {
  return msg.substring(0, num);
}
console.log(shortMsg("this is a long message", 10));
//--------------------------------------------------------------------------------------------
/* 33. Create a Countdown Timer
You are building a quiz app, and each question needs a countdown timer of 10 seconds
for the user to answer. Implement a countdown timer that decrements every second.
*/
function timer(sec) {
  let x = setInterval(() => {
    console.log(sec);
    sec--;
    if (sec < 0) clearInterval(x);
  }, 1000);
}
timer(10);
//--------------------------------------------------------------------------------------------
/* 34. Random Number Between Two Values
You are developing a dice roll feature for a game, where players can roll a
dice to generate a random number between 1 and 6. Implement a function to generate
a random number between two given values.
*/
function roll(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(roll(1, 6));
//--------------------------------------------------------------------------------------------
/* 35. Convert a Number to a String
You are working on a form where users input their age, and you need to convert the
entered number into a string for further processing or display. Implement a function to
convert a number to a string.
*/
function numToStr(n) {
  return n.toString();
}
console.log(numToStr(23));
//--------------------------------------------------------------------------------------------
/* 36. Convert a String to a Number
You are developing a payment system where the amount is received as a string from
the user input. Before performing any calculations, you need to convert the string
amount into a number. Implement a function to convert a string to a number.
*/
function strToNum(txt) {
  return Number(txt);
}
console.log(strToNum("50"));
//--------------------------------------------------------------------------------------------
/* 37. Get the Current Date and Time
You are building a logging system that tracks when a user logs into their account. You
need to capture the current date and time to record the login event. Implement a
function to get the current date and time.
*/
function now() {
  return new Date();
}
console.log(now());
//--------------------------------------------------------------------------------------------
/* 38. Get the Day of the Week
You are developing a scheduling application that needs to display the current day of the
week to the user, so they know which day it is. Implement a function to get the day of
the week.
*/
function getDayName() {
  let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[new Date().getDay()];
}
console.log(getDayName());
//--------------------------------------------------------------------------------------------
/* 39. Check if an Array Contains a Specific Element
You are working on an inventory management system and need to check if a certain
product ID exists in the list of products. Implement a function to check if an array
contains a specific element.
*/
function hasRole(arr, val) {
  return arr.includes(val);
}
console.log(hasRole(["admin", "user", "editor"], "user"));
//--------------------------------------------------------------------------------------------
/* 40. Find the Length of an Array
You need to determine how many products are listed in your inventory. Write a function
to find the length of an array that holds product IDs.
*/
function getLength(arr) {
  return arr.length;
}
console.log(getLength([101, 102, 103, 104]));
