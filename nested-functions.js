//Defining functions inside other functions
//Concept of closure=nested functions and function scope

function outer(){
    console.log('outer');
        function inner(){
            console.log('Inner');
        }
        inner();
}
outer();