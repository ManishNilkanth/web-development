let arr = [1,2,3,4,4,5,6,7];

let sum = 0;
for (const value of arr) {

    sum += value;
}
console.log(sum);

arr.push("Ram");

console.log(arr);

let length = arr.push(34);

console.log(arr);
console.log("length is" + length)

length = arr.pop();

console.log(arr);
console.log("length is" + length)
 
let marks = [34,67,89,90,99,89,87,5,44,5,4,45,35,75,65];

let aboveAGrad = marks.filter((number)=>{
    if(number > 80)
    {
        return number;
    }
})
console.log(aboveAGrad);

let above33 = marks.map((number)=>{
    return number - 33;
})
console.log(above33);
 