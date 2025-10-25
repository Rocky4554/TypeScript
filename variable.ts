let str:string="Raunak";
console.log(str);

let num:number=42;
console.log(num);

let isCompleted:boolean=true;

//never variaabe

const error=(err:string):never=>{ // means when a function never returns anything 
 throw new Error(err);
}

function dispalyname(name:string):void{ // void means function has no retirn type like in C++
    console.log(name);
}

// multiple types 

let variable: string | number = 55;  // string function and array function will not be used on the this .
