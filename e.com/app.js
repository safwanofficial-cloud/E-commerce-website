/*const id = Symbol("123");
const anotherid = Symbol("123");
console.log( id === anotherid );

const bignumber  =  6387235283223n

let outsideTemp = null;

const heros = [" ninja , shaktiman , doga "];
let obj = {
    name : "Safwan",
    age : 22 ,
}
 
const myfunction =  function () {
       console.log("hello world");
    
}

console.log ( typeof myfunction ); 


const name = "Safwan";
const repoCount = 2;

console.log(`My Name is ${name} and my repo is ${repoCount}`); 

const BIRTHDAY = '18.04.2000';

function someCode(birthdayStr) {
  const [day, month, year] = birthdayStr.split('.').map(Number);
  const today = new Date();

  let age = today.getFullYear() - year;
  const hasHadBirthdayThisYear =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return age;
}

const AGE = someCode(BIRTHDAY);
console.log(AGE); */


const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('hitesh-hc-com')

// console.log(gameName[0]);
// console.log(gameName.__proto__);


// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))

console.log(gameName.split('-'));



const baccha = 'Nesat ekta kuttarbaccha ';
console.log(baccha.split(' '));

const number22 =  1000000
console.log ( number22.toLocaleString('en-IN') ) ;

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)