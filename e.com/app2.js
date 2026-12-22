let myDate = new Date()
 console.log(myDate.toString());
 console.log(myDate.toDateString());
 console.log(myDate.toLocaleString());
console.log(typeof myDate);
const now = new Date();

console.log(myDate.toLocaleDateString()); // local date
console.log(myDate.toLocaleTimeString()); // local time
console.log(Intl.DateTimeFormat().resolvedOptions().timeZone); // timezone