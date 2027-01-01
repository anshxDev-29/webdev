// const d = new Date();
// console.log(d);
// console.log(d.getDate());
// console.log(d.getDay());
// console.log(d.getTime());

// const d = new Date("2026-12-27");
// console.log(d.toDateString());

// Date calculation

// const date1 = new Date();
// const date2 = new Date("2026-7-17");
 
// const d = new Date("03/25/2015");
// console.log(d);

// const d = new Date("2021-03-25");
// console.log(d.getMinutes());

// const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// const d = new Date("2021-03-25");
// let day = days[d.getDay()];
// console.log(day);


// let ms = Date.now();
// console.log(ms);


// const d= new Date();
// d.setDate(23);
// d.setMonth(11);
// d.setFullYear(2026);
// console.log(d.toDateString());
// console.log(d.toLocaleDateString());
// console.log(d.toLocaleString());



// countdown timer
// days,hours,minutes,seconds

const date1 = new Date();
const date2 = new Date("2027-6-29");

const diff = date2 - date1;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));
const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((diff % (1000 * 60)) / 1000);

console.log(days,hours,minutes,seconds);
