// nesting
/*
let age =769;
if (age >= 18) {
    if (age >= 60) {
        console.log("senior")
    } else {
        console.log("middle men")
    }
} else {
    console.log("bacha hai madhrchod ")
} */

// if else ke andr bhi if else ho skta hai 



// nesting loop

/*
for (let i = 0; i < 5; i++) {
    let str = "";
    for (let j = 0; j < 5; j++) {
        str = str + j;

    }
    console.log(i, str);
} */



// 2s leta hai data bhejne me normallly uske liye settimeout use kr lenge
  
function getData(dataId){
    setTimeout(() => {
        console.log("data", dataId)
    }, 2000);
}

getData(1); //2s
getData(2); //2s
getData(3); //2s
// data1
// data2
// data3