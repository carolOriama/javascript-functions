//Determines who can access what

//      *************************************
//      *  Global                           *
//      *      *******************          *
//      *      *                 *          *
//      *      *                 *          *
//      *      *******************          *
//      *                                   *
//      * **********************************

//Functions defined inside a function cannot be accessed outside the function
//A function can access all the variables inside the scope it is defined

//Global is Outer Function

//Variables defined inside a function
function doSomething(){
    let x =10;
    const y=20;
    let z =30;

    console.log(x,y,z);
}
doSomething();



//Variables defined outside a function
var x= 10;
const y= 20;
let z= 30;

function doSomething(){
    console.log(x,y,z);
}

doSomething();