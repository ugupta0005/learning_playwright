var a = 20
console.log("a in strating =", a)
//var b = 25

let myName = "Umang"
let greetings = `Hi my name is ${myName}`
console.log(greetings)
math = `2+2 = ${2+2}`
console.log(math)

function test(){
    var b = "umang"
    console.log("a inside function  =", a)
    console.log("b inside function=", b)

    if(true){
        var b = "ug"
        console.log("b Inside if block =", b)
        console.log("a inside if block =", a)
    }
    console.log("b after if block =", b)
}

test();

var x = "umang"

if(true){
    console.log("x inside if block =", x)
    var x = "ug"
    console.log("x2 inside if block =", x)
}