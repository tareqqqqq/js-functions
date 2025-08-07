// task-01
// Take four parameters. Multiply the four numbers and then return the result

function fourParameters(a,b,c,d){
 const result=a*b*c*d;
 return result;
}
const result= fourParameters(2,3,5,6);
// console.log(result);

// task-02
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function oddEvenNumber(number){
    if(number%2===1){
        return number*2;

    }
    else(number%2===0) 
        return number/2;
    
        
    


}
const value= oddEvenNumber(101)
// console.log(value);

// task-03
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// function make_avg(numbers){
//     let sum = 0;

//     for(const number of numbers ){
//         const sum= sum +number;

       
        
//     }
//      return sum;

// }
// const sum= make_avg(['12','24','38','44','55','67'])

// console.log(sum);

// Task-4
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string
function countZeros(binaryString) {
  let zeroCount = 0; 
  for (let i = 0; i < binaryString.length; i++) { 
    if (binaryString[i] === '0') { 
      zeroCount++; 
    }
  }
  return zeroCount; 
}


const myBinaryString = "10110010";
const numberOfZeros = countZeros(myBinaryString);
// console.log(`The number of zeros in "${myBinaryString}" is: ${numberOfZeros}`);

// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd

function odd_even(number){
    if (number%2===0){
         return number;
    }
    else(number%2===1)
     return number
    
}
console.log(odd_even(1001));