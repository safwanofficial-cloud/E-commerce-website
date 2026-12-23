let myDate = new Date()
 console.log(myDate.toString());
 console.log(myDate.toDateString());
 console.log(myDate.toLocaleString());
console.log(typeof myDate);

//let myCreatedDate = new Date("01-14-2023")

const now = new Date();

console.log(myDate.toLocaleDateString()); // local date
console.log(myDate.toLocaleTimeString()); // local time
console.log(Intl.DateTimeFormat().resolvedOptions().timeZone); // timezone

let myTimeStamp = Date.now()
console.log (myTimeStamp);
//console.log (myCreatedDate.getTime());
console.log(myTimeStamp);
//console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000))

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1 );
console.log(newDate.getDay());

console.log (`${newDate.getDay()} and the time ` )


console.log (newDate.toLocaleString('default', {
  DateTimeFormat : "long",
}) )



console.log (newDate.toLocaleString('default', {
  weekday: "long"
}) )