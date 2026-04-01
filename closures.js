//Closure is a nested function-----It is a function that can have free variables together with an environment that can run the functions

function outer(x){
    function inner(y){
        return x+y;
    }
    return inner;
}

const outerReturn = outer(10);

outerReturn(2)