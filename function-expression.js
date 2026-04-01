//We can use it to declare a function
const printMe = function(){
    console.log("Printing...")
}

printMe()

//function expression with parameters
const printAgain = function(a,b){
    console.log(a,b)
}

printAgain(12,20)

//Return from a function
// function sum(a,b){
//     return a+b
// }

// sum(10,5)

// function sum(a,b){
//     let ret = a+b
//     return ret
// }

// sum(2,3)


function calc(a,b){
    return (2*(a+b));
}

calc(2,3);