//  write a function to give me the sum of all numbers in an array

// task-03

function sumOfAll(numbs){
    let sum=0;
    console.log(numbs.length);
    for(const number of numbs){
           
         sum=sum+number;
         avg=sum/numbs.length
        
    }
     
 return avg;
}
 const numbs=[25,25,25,25]
 const sum=sumOfAll(numbs)
 console.log(avg);


// function sumOfNumbers(numbers) {
//     let sum = 0;
//     for(const number of numbers){
//         console.log(number);
//         sum = sum + number;
//     }
//     return sum;
// }
// const numbs = [4, 2, 1, 6];
// const sum = sumOfNumbers(numbs);
// console.log('Sum of numbers is', sum);