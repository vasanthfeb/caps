// .var = is global scope (it will work on both inside function and out side function)






























// (want to study about bitwise operator)




// increment decrement(+,-)
// post fix increment(a++)

let a=4
const b=a++
console.log("a:"+ a, "b:" +b) 
// pre fix increment(++a)
let c=4
const d=++c
console.log("c:"+c, "d:"+d)



// switch case

let a=prompt("enter ur number")
a=Number(a)


switch(a){
  case 1:
    console.log("this is one");
    break;
  case 2:
    console.log("this is two")
    break;
  case 3:
    console.log("this is three");
    break;
    default:
      console.log("this  is default")    
}



// while loop
while(a<=100){
  
  console.log(a);
  a++
}



// do while loop
let table=3;
let limit=10;
let i=1


do{
  console.log(table+ " X "+limit+ " = "+(table*i));
  i++;
}while(i<=limit)



  // for loop


for (let i=1;i<=100;i++){
  console.log(i)
}



// nested for loop

let num=[]
for(let i=0; i<=5;i++){
    num.push([])
    for(let j=0; j<=5;j++){
      num[i].push(j)
    }
}
console.table(num)





// for of loop (for each)
// type=1

let name=["vasanth","sheeba","sarala","indhu","sasi","sathya","abhi","ashwin"];



for(let i=0;i<name.length;i++){
  console.log(name[i])
}
// type=2

let name=["vasanth","sheeba","sarala","indhu","sasi","sathya","abhi","ashwin"];



for (names of name){
  console.table(names)
}

// for in loop


let user={
  naem:"vasnath",
  age:20,
  city:"cbe"
}

for(let obj in user){
  console.log(obj +" : "+user[obj])
}



//break statement 


for(let i=45;i<50;i++){
  console.log(i)
  if(i==47){
    break;
  }
}


// continue statement
for(let i=45;i<50;i++){
  
  if(i==47){
   continue;
  }
  console.log(i)
}


//functions
function add(a,b){
  return a+b;
}
console.log(add(4,5));
console.log(add(4,15));
console.log(add(24,15));


// function with arbitrary argument
var inp=document.getElementById("vas").value

function fun(){
  let total=0;
  for(let i=0; i<arguments.length;i++){
    total+=arguments[i];
  }
  return total;
}

console.log(fun(565,656,5))



// functions as expression

const add=function(a,b){
  return a+b;
}
console.log(add(34,5))


// arrow function

const fun =(a,b)=>{
  return a+b;
}
console.log(fun(4,5))


// callback function

function fun(){
  console.log("this is call back function");
}

function two(fun){
  fun();
}
two(fun)



 //set time out function
    
 setTimeout(function (){
  console.log("this is time out function")
},5000)



//set time out function
    
setInterval(function (){
  console.log("this is set interval function")
},4000)
