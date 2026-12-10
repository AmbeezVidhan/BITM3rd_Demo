function subtract(a, b) {
  const sub1 = a - b;
  const sub2 = b - a;
  
  // Return both values in an object
  return { sub1, sub2 }; 
}

const result1 = subtract(60, 50);
console.log(result1.sub1, result1.sub2); 

const result2 = subtract(65, 70);
console.log(result2.sub1, result2.sub2); 

//arrow function
const mul = (a,b)=> a*b;
console.log(mul(10,21))


function subtract(a, b) {
  const sub1 = a - b;
  const sub2 = b - a;
  
  // Return both values in an object
  return { sub1, sub2 }; 
}

const result1 = subtract(60, 50);
console.log(result1.sub1, result1.sub2); 

const result2 = subtract(65, 70);
console.log(result2.sub1, result2.sub2); 

//arrow function
const mul = (a,b)=> a*b;
console.log(mul(10,21))
