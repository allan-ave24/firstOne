//Errors and exceptions
// let multiply = (a,b) => a + b;
// let reuslt = multiply(10,20);
// console.log(result);

//errors without exceptions
// console.log(100 / 0);
// console.log(100 * "abc");

//Basic types of error
/*syntax error ---> code is ill-formed, typos, or unmatching parantheses or brackets
reference error --> occurs when a function or variable doesnt exist
type error --> occurs when a value is not the expected type
range error --> this error is generated when you pass a value to a function outside of its range
*/

//TRY...CATCH statement
//syntax:
try{
//code to try

}catch (error){//sometimes its err or just e

//code to run in case of an error, which throws an exception
};
//finally statement --> last optional block
// it can be used with or without a catch block 
//syntax:
try{

}finally{

}

//throw statement and custom errors
//throw is a way to generate your own exceptions