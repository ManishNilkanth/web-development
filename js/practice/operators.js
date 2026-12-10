//arithmetic operators
let a = 10;
let b = 4;
const product = {
    productName : "Pen",
    description : "parket Jotter Standard CT Ball Pen",
    rating : 4,
    totalReview : 770,
    price: 270,
    mrp : 285,
    discount: 5
}
let multi = a * b;

let power = a ** b;
console.log(power);
console.log(multi);

a **= b;
console.log(a);

b *= a;
console.log(b);

// and so on ** use for power and * for multiplication

//conparitor operator

let num = 24;

let myName = "24";

let secondNum = 24;

if(num == myName)
{
    console.log("It checks only the value not the type");
    if(num == secondNum)
    {
        console.log("For both string and number it checked only the value not their types");
    }
}

if(!(num === myName))
{
    console.log("here it is checking it's type too. Since I have used ! operator that's why it is showing")
    if(num === secondNum)
    {
        console.log("Same for the number also . Now it checked both the value and its type too");
    }
}

if(num !== myName)
{
    console.log("It worked because it's type is deferent");

    if(!(num !== secondNum))
    {
        console.log("Here is also working");
    }

}

let productArr = Array.from("product");
console.log(productArr);



 
