// let age =5;
// let gender ='female';
// let finaldiscount;

// if(age<=5){
//     finaldiscount=100;
// }
// else if(gender==='female'){
//     finaldiscount =50;
// } else if(age<=8){
//     finaldiscount =50;
// } else if(age>=65){
//     finaldiscount =30;
// }
// else{
//     finaldiscount=0
// }

// // console.log(`your final discount is ${finaldiscount} `)

// function determineDriverStatus(){
//     let age =21;

//     if(age>18){
//       return 'You can Drive'  
//     }
//     else{
//         return 'use a bicyle'
//     }
// }

// console.log(determineDriverStatus())


// function sum(a ,b){
//     return a+b;
// }

// console.log(sum(4,6));

// function greeting (name ='Leo'){
//     return `Namaste ${name} `
// }

// console.log(greeting('titu'))

function oddEven(number){
  
    if(number%2==0){
        return 'even';
    }
    else{
        return 'odd';
    }
}

console.log(oddEven(48));

function largerOf2Num(a,b){
    if(a>b){
        return a;
    }
    else{
        return ` B is greater${b}`;
    }
}

console.log(largerOf2Num(10,8))

let product ={
    company:'Mango',
    price:2000,
    item_name:'Cotton striped Tshirt',

    displayprice:function(){
        console.log(`Price of the product is${this.price}`)
    }

}

console.log(product.displayprice());

console.log('this is leo coding'.replace("leo","pillu"))