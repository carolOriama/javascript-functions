//Allows a function to accept any number of arguments as an array
//A function defination can only have on rest paramenter
//THe rest parameter must be the last parameter


function collecting(x, ...y){
    console.log(x)
    console.log(y)

}

//rest packs arguments into a single array
//so...x will take 2 and y will take 3---9
collecting(2,3,4,5,6,7,8)