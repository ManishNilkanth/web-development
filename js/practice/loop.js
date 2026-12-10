let num = 20;

let i = 1;

while(i <= num)
{
    console.log(i);
    i++;
}

let myInfo = {
    myName: "Manish",
    age: 24,
    place: "khandwa",
    isGood: true
};

for (const key in object) {
    if (!Object.hasOwn(object, key)) continue;
    
    const element = object[key];
    
}