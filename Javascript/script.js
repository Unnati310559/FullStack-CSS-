/*let a =5;
console.log(a,typeof a);
a = "Hello";
console.log(a,typeof a);
a = true;
console.log(a,typeof a);
a=null;
console.log(a,typeof a);
a=undefined;
console.log(a,typeof a);
let y=null;
if(y==null){
    console.log("y is null");
}
var myobj={
    name:"John",
    show:showName,
};
myobj.show();
function showName(){
    console.log(myobj.name);
}
const arr = [1,2,3,4,5];
arr.push(6);
console.log(arr);
arr.pop();
console.log(arr);
arr[0]=10;
console.log(arr);
let arr=[1,"GLA",2.5,null,undefined,true];
console.log(arr);
arr.shift();
console.log(arr);
arr.unshift("Hello");
console.log(arr);*/


function armstrong(num) {
    let temp = num;
    let sum = 0;
    let digits = num.toString().length;

    while (temp > 0) {
        let rem = temp % 10;
        sum = sum + rem ** digits;
        temp = Math.floor(temp / 10);
    }

    return sum === num;
}

function checkAndShow() {
    let val = Number(document.getElementById("num").value);

    if (armstrong(val)) {
        document.getElementById("result").innerText =
            val + " is an Armstrong number";
    } else {
        document.getElementById("result").innerText =
            val + " is not an Armstrong number";
    }
}

