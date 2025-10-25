function addTwo(num:number){
    return num + 2;
}

addTwo(5);

function add(a: number, b: number): number { // the third (number) indicates the return type of the function
  return a + b;
}

console.log(add(10, 5));


function printInfo(name: string, age?: number) {// here age is optional 
  console.log(`Name: ${name}, Age: ${age || "Not provided"}`);
}

printInfo("Raunak");
printInfo("Amit", 22);

// function return object 
function createUser():{name:string,age:number}{
    return {name:"Raunak",age:22}
}
