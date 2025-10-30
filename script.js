
let num = 0;

function logItems(array) {
    for (let i = 0; i < array.length; i++) {
        num += 1;
        console.log(`${num} ${array[i]}`);
    }
}

logItems(['Mango', 'Danylo', 'Poly']);

let total = 0;

function calculateEngravingPrice(message, pricePerWord) {
    for (let i = 0; i < message.length; i++) {
        message[i] = pricePerWord;
        total += message[i];
    } 
    return total;
}

console.log(calculateEngravingPrice(['hello', 'World', 'string', 'danylo'], 50));

function findLongestWord(string) {
    let word = string.split(' ');
    let longestWord = '';
    

    for (let element of word) {
        if (element.length > longestWord.length) {
            longestWord = element;
        }
    }

    return longestWord;
}

console.log(findLongestWord('hello js abc'));

function formatString(string) {
    if (string.length > 40) {
        let clippedString = string.slice(0, 41);
        return `${clippedString}...`;
    }
    else {
        return string;
    }
}

console.log(formatString('hello world, string, abc, danylo mango poly, ajax'));


function checkForSpam(message) {
    if (message.includes('spam')) {
        return true;
    }
    else if (message.includes('sale')) {
        return true;
    }
    else {
        return false;
    }
}

console.log(checkForSpam('sale'));

let input;
const numbers = [];
let totalNumbers = 0;

while (true) {
    input = prompt('введіть число');

    if (input === null) {
        break;
    }
    if (input === '') {
        break;
    }

    input = Number(input);

    if (isNaN(input)) {
        console.log('не число попробуйте знову');
        break;
    }

    numbers.push(input);
}

for (let i = 0; i < numbers.length; i++) {
    totalNumbers += numbers[i];
}

console.log(totalNumbers);

function isLoginValid(login) {
    if (login.length >= 4 && login.length <= 16 ) {
        return true;
    }
    else {
        return false;
    }
}

function isLoginUnique(allLogins, login){
    let message;

    for (let item of allLogins) {
        if (item === login) {
            message = false;
        }
        else if (item !== login) {
            message = true;
        }
    }

    return message;
    
}

function addLogin(allLogins, login) {

    if (isLoginValid(login) === false) {
        return  'Помилка! Логін повинен бути від 4 до 16 символів';
    }

    if (isLoginUnique(allLogins, login) === false) {
        return 'Такий логін уже використовується!';
    }

    if (isLoginUnique(allLogins, login) === true) {
        allLogins.push(login);
        return 'Логін успішно доданий!';
    }
    
}

console.log(addLogin(['mango123', 'poly234', 'ajax589'], 'danulo123'));