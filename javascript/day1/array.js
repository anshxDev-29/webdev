const otp = Math.random();
const num = otp*10000;
// console.log(num-num%1);


const arr = [1,2,3,4,5,"rohit",true]
// console.log(arr.length);
// length

// console.log(arr[3]); 

// const newarr = structuredClone(arr);
// console.log(newarr == arr);



const myarr = []
myarr.push(30);
myarr.push(40,58,"ANSH");
myarr.push(76)

myarr.unshift(10)
myarr.unshift("ram")
//add at starting

myarr.shift();
//del at starting


// console.log(myarr.indexOf(58));


// console.log(myarr);


// console.log(myarr.slice(2,4));
// slice from 2-4
//org array doesn't change

// console.log(myarr.splice(2,4));
//4 elems from 2 index
//org array changes

let arr2d = [[1,2,3],[4,5,6],[7,5,6]];

let newarr = arr2d.flat();
// flat fxj used to convert 2d array into 1d
console.log(newarr);
