console.log("function in js");
let myInfo = {
    place : "Khandwa",
    state : "MP",
    isGood : true
};

function sum(a , b)
{
    console.log(a+b);
}

function print(data)
{
    for (const key in data) {
        if (!Object.hasOwn(data, key)) continue;
        
        const element = data[key];
        
        console.log(key + " = " + element);
    }
}

sum(13,43);

let data = (data)=>{
    data.name = "Your name";
    data.age = 22;

    print(data);
}

data(myInfo);