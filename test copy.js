const questions = [
  { text: "Which keyword is used to declare a variable that can be reassigned?", options: ["const", "var", "let", "static"], answer: 2 },
  { text: "What is the value of a variable declared but not initialized?", options: ["null", '""', "0", "undefined"], answer: 3 },
  { text: "What does `const` prevent?", options: ["Redeclaration", "Reassignment", "Access", "Scope"], answer: 1 },
  { text: "What is `var` primarily scoped to?", options: ["Global", "Function", "Block", "Module"], answer: 1 },
  { text: 'What is the type of `"Hello"`?', options: ["String", "Number", "Boolean", "Object"], answer: 0 },
  { text: "Which of the following is a non-primitive data type?", options: ["Number", "Symbol", "Object", "Boolean"], answer: 2 },
  { text: "What does `typeof null` return?", options: ["null", "undefined", "object", "string"], answer: 2 },
  { text: "Which is a correct BigInt declaration?", options: ["let x = 9999b", "let x = 9999n", "let x = BigInt", "let x = big(9999)"], answer: 1 },
  { text: "What is the output of `typeof Symbol()`?", options: ["symbol", "object", "string", "function"], answer: 0 },
  { text: "What is the purpose of an array?", options: ["Hold key-value pairs", "Store a single value", "Store multiple values", "Return functions only"], answer: 2 },
  { text: "What is the index of the first item in an array?", options: ["0", "1", "-1", "undefined"], answer: 0 },
  { text: "Which notation is used to access object keys with spaces?", options: ["dot", "bracket", "arrow", "slash"], answer: 1 },
  { text: 'How can you access the value of `myObject["email"]`?', options: ["myObject.email", "myObject(\"email\")", 'myObject["email"]', "All of the above"], answer: 2 },
  { text: "Which of the following is falsy?", options: ['"false"', "0", '"0"', "true"], answer: 1 },
  { text: "What does `Boolean(null)` return?", options: ["true", "null", "false", "NaN"], answer: 2 },
  { text: "Which operator is used to concatenate strings?", options: ["+", "*", "&", "%"], answer: 0 },
  { text: 'What is the result of `"5" + 3`?', options: ["8", '"53"', "NaN", "undefined"], answer: 1 },
  { text: 'What is the result of `"5" - 1`?', options: ["4", '"51"', "NaN", "undefined"], answer: 0 },
  { text: "Which operator returns the remainder?", options: ["/", "%", "**", "=="], answer: 1 },
  { text: "What does the `++` operator do?", options: ["Subtracts 1", "Multiplies", "Increments by 1", "Divides"], answer: 2 },
  { text: "What is `5 ** 2`?", options: ["7", "10", "25", "52"], answer: 2 },
  { text: "What does `!==` compare?", options: ["Type only", "Value only", "Value and type", "None"], answer: 2 },
  { text: "What is `false && true`?", options: ["true", "false", "undefined", "error"], answer: 1 },
  { text: "What is the result of `true || false`?", options: ["true", "false", "null", "undefined"], answer: 0 },
  { text: 'What is returned from `"5" == 5`?', options: ["false", "true", "error", "NaN"], answer: 1 },
  { text: "What does the `!` operator do?", options: ["Adds", "Negates", "Multiplies", "Coerces"], answer: 1 },
  { text: "What value is considered falsy?", options: ['"0"', "null", '"false"', "[]"], answer: 1 },
  { text: "Which array method adds an element to the end?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
  { text: "Which array method removes the first item?", options: ["pop()", "shift()", "push()", "unshift()"], answer: 1 },
  { text: "What does .length return on an array?", options: ["Number of characters", "Number of elements", "Index", "Last element"], answer: 1 },
  { text: "What does the ternary operator do?", options: ["Declares a variable", "Assigns a string", "Short-hand if...else", "Loops through elements"], answer: 2 },
  { text: "What’s the syntax for a ternary?", options: ["condition ? true : false", "if condition: true", "condition then true else false", "All of the above"], answer: 0 },
  { text: "What is the basic structure of an if statement?", options: ["if () => {}", "if condition", "if (condition) {}", "if: condition"], answer: 2 },
  { text: "What will `if (0)` evaluate to?", options: ["true", "false", "undefined", "error"], answer: 1 },
  { text: "Which keyword runs if no if/else condition is true?", options: ["skip", "stop", "else", "default"], answer: 2 },
  { text: "When does a switch statement use `default`?", options: ["Always", "Never", "If no case matches", "When condition is true"], answer: 2 },
  { text: "Which loop checks the condition before the first run?", options: ["do...while", "for", "while", "loop"], answer: 2 },
  { text: "What loop guarantees at least one run?", options: ["while", "do...while", "for", "none"], answer: 1 },
  { text: "What is the correct format for a for loop?", options: ["for (init; cond; incr)", "for cond", "for () {}", "repeat()"], answer: 0 },
  { text: "What loop iterates over object keys?", options: ["for...in", "for...of", "while", "loop()"], answer: 0 },
  { text: "Which loop is best for array values?", options: ["for...in", "for...of", "while", "switch"], answer: 1 },
  { text: "What does continue do?", options: ["Ends loop", "Skips current iteration", "Repeats loop", "Exits function"], answer: 1 },
  { text: "What does Object.keys(obj) return?", options: ["An array of values", "A number", "An array of keys", "Undefined"], answer: 2 },
  { text: "What does Object.entries(obj) return?", options: ["Array of arrays", "String", "Keys only", "Functions only"], answer: 0 },
  { text: "What is a function?", options: ["A loop", "A variable", "A reusable block of code", "A data type"], answer: 2 },
  { text: "Which function type is hoisted?", options: ["Function expression", "Arrow function", "Function declaration", "Callback"], answer: 2 },
  { text: "What is the purpose of `return` in a function?", options: ["Ends function", "Returns a value", "Both", "None"], answer: 2 },
  { text: "Which is a correct function declaration?", options: ["function greet() {}", "greet = function() {}", "let greet() {}", "def greet()"], answer: 0 },
  { text: "What is a parameter?", options: ["A function call", "A return value", "A placeholder in a function", "A loop counter"], answer: 2 },
  { text: "What is an argument?", options: ["Variable outside a function", "Value passed to a function", "Return value", "Loop variable"], answer: 1 },
  { text: "Which of the following defines an arrow function?", options: ["function = () =>", "() => {}", "=> {}", "() -> {}"], answer: 1 },
  { text: "What is a callback function?", options: ["A function that returns another", "A function passed into another function", "A loop", "A conditional"], answer: 1 },
  { text: "What does setTimeout() require?", options: ["A string", "Two arguments", "Only time", "A loop"], answer: 2 },
  { text: "Which method modifies the original array?", options: ["slice()", "splice()", "map()", "filter()"], answer: 1 },
  { text: "What does .slice() return?", options: ["Modified array", "Same array", "Shallow copy", "Filtered array"], answer: 2 },
  { text: "Which method returns a new array?", options: ["splice()", "forEach()", "map()", "None"], answer: 2},
  { text: "What does forEach() return?", options: ["A new array", "Nothing", "An object", "A string"], answer: 1 },
  { text: "What does filter() do?", options: ["Sort values", "Return elements based on condition", "Remove first", "Return undefined"], answer: 1 },
  { text: "What kind of error is `let a = b;` if `b` is undefined?", options: ["TypeError", "ReferenceError", "SyntaxError", "RangeError"], answer: 1 },
  { text: "Which error occurs if you use wrong type?", options: ["TypeError", "SyntaxError", "RangeError", "LogicError"], answer: 0 },
  { text: "What does try...catch do?", options: ["Terminates app", "Handles errors", "Avoids loops", "Declares variables"], answer: 1 },
  { text: "What does `finally` do?", options: ["Skips catch", "Runs only on error", "Always runs", "Never runs"], answer: 2 },
  { text: "What is the result of 100 / 0?", options: ["Error", "NaN", "Infinity", "0"], answer: 2 },
  { text: "What does `throw` do?", options: ["Declares variable", "Loops code", "Raises exception", "None"], answer: 2 },
  { text: "What does `instanceof` return?", options: ["Error", "String", "Boolean", "undefined"], answer: 2 },
  { text: "What is the purpose of a class?", options: ["Iterate array", "Blueprint for objects", "Sort arrays", "Error handling"], answer: 1 },
  { text: "What does `constructor` do in a class?", options: ["Loop", "Call parent", "Initialize object", "Return a method"], answer: 2 },
  { text: "What keyword is used to inherit from another class?", options: ["inherit", "this", "extends", "parent"], answer: 2 },
  { text: "What does `super()` do?", options: ["Returns object", "Calls parent constructor", "Ends method", "Declares method"], answer: 1 },
  { text: "What does class method overriding do?", options: ["Deletes method", "Replaces parent method", "Declares variable", "Skips constructor"], answer: 1 },
  { text: "What is used to create multiple rows of comments?", options: ["/*", "//", "Comment", "*"], answer: 0 },
  { text: "What is used for a single row of comments?", options: ["//", "/*", "Comment", "None"], answer: 0 },
  { text: "How do you add an external JavaScript file to a HTML file?", options: ["JavaScript", "script src", "js", "script"], answer: 1 },
  { text: "How do you input JavaScript within a HTML file without the use of a external JavaScript file?", options: ["script src", "script href", "link", "script"], answer: 3 },
  { text: "Where can you input JavaScipt in a HTML file?", options: ["Head", "Body", "Both", "Neither"], answer: 2 },
  { text: "What symboles are used for equal?", options: ["!==", "==","===", "Both == and ==="], answer: 3 },
  { text: "What symboles are used for not eqaul?", options: ["!=", "Both != and !==", "==", "!=="], answer: 1},
  { text: "What is the purpose of the if...else statement in JavaScript?", options: ["To execute a block of code if a condition is true, and a different block of code if the condition is false.", "To define a function", "To repeat a block of code while a condition is true", "To prove a function wrong"], answer: 0 },
  { text: "What is the purpose of the let and const keywords in JavaScript?", options: ["They are used to declare functions.", "They are used to declare variables with block scope.", "They are used to declare global variables.", "They are used to create objects."], answer: 1 },
  { text: "What is the difference between var and let in terms of scope?", options: ["var has function scope, while let has block scope.", "var and let have the same scope.", "var has block scope, while let has function scope.", "None of the above."], answer: 0 },
  { text: "What is the difference between the while loop and the do...while loop in JavaScript?", options: ["There is no difference", "The do while loop executes the code block before checking the condition, while the while loop checks the condition before executing the code block", "The while loop can only be used with arrays, while the do...while loop can be used with any iterable object", "Both b and c"], answer: 1 },
  { text: "What is the purpose of the label statement in JavaScript loops?", options: ["To specify the name of the loop variable", "To specify a name for the loop, which can be used with break and continue statements", "To specify a name for the loop, which can be used with return statements", "Does not do anything"], answer: 1 },
  { text: "How do you use the for...of loop with an iterable object?", options: ["You can use the Symbol.iterator property", "By using the for...in loop with the iterable object", "By using the forEach method with the iterable object", "You can not"], answer: 0},
  { text: "What is the purpose of the yield keyword in JavaScript generator functions?", options: ["It returns a value from the generator function", "It suspends the execution of the generator function and returns a value", "It terminates the execution of the generator function and returns a value", "It creats a new array"], answer: 1 },
  { text: "What is the difference between the for...of loop and the forEach method in JavaScript?", options: ["There is no difference", "The for...of loop returns a new array, while the forEach method modifies the original array", "The for...of loop can be used with any iterable object, while the forEach method can only be used with arrays", "Both b and c"], answer: 2 },
  { text: "How do you create a custom iterator in JavaScript?", options: ["By defining a function that returns an iterable object with the Symbol.iterator method", "By defining a function that returns an iterator object with the next method", "By defining a function that takes an iterable object as input and returns a modified version of the object", "By typing var"], answer: 1 },
  { text: "What is the difference between dot notation and bracket notation when accessing object properties?",  options: ["There is no difference", "Dot notation is used with string property names, while bracket notation is used with numeric property names", "Dot notation is used with numeric property names, while bracket notation is used with string property names", "Neither b nor c"], answer: 1 },
  { text: "What is JSON in JavaScript?", options: ["A data format that stands for JavaScript Object Notation", "A function that converts objects to strings and vice versa", "A JavaScript method for parsing JSON data", "A data type"], answer: 0 },
  { text: "How do you create an object in JavaScript?", options: ["Using the let keyword", "Using the var keyword", "Using the object literal notation or the new keyword", "Using a specific name"], answer: 2 },
  { text: "How do you remove a property from a JavaScript object?", options: ["Using the removeProperty method", "By setting the value of the property to null", "By using the delete operator with the property name", "you can't"], answer: 2 },
  { text: "What is the outcome of ('5'-'5')?", options: ["55", "5", "0", "25"], answer: 2 },
  { text: "What type of programing language is JavaScript?", options: ["Complex", "Uninterpreted", "Interpreted", "Hard"], answer: 2 },
  { text: "What is the purpose of the default parameters in JavaScript?", options: ["To provide a default value if an argument is not specified", "By assigning a value", "There is no purpose", "The function is in error mode"], answer: 0 },
  { text: "Can a function have both required parameters and default parameters?", options: ["Yes, all parameters can be set to defult", "No they are must remain seperate", "There is no difference", "Why would you do that?"], answer: 0 },
  { text: "What is a closure in JavaScript?", options: ["Comes at the end of a function", "By defining a function inside another functionand returning it", "A function that has access to variables in its outer function", "Yes"], answer: 2 },
  { text: "How do you create a closure in JaveScript?", options: ["A function that has access to a variables in its outer function", "All parameters are set to default", "By calling return", "By defining a function inside another function and returning it"], answer: 3 },
  { text: "When was Symbol introduced?", options: ["ES3","ES4", "ES6", "ES7"], answer: 2 },
  { text: "What is Boolean used for?", options: ["Used to represent false", "Used to represent true", "Used to represent a string", "Used to represent both true and false"], answer: 3 },
  { text: "How can scope pollution be prevented?", options: ["By declaring variables with the var, let, and const keyword", "By using unique names", "By avoiding using global variables unenecessaily", "All of the above"], answer: 3 },
  { text: "Which method do you use to remove an element at the end of an a array in JavaScript?", options: ["push()", "shift()", "unshift()", "pop()"], answer: 3 },
];



/********************  test.js  ********************/

/* 1) Your questions array goes here */


/* 2) Helpers */
function shuffleArray(array){
  for (let i = array.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function buildQuiz(){
  const quizForm = document.getElementById("quizForm");
  if (!quizForm) return;

  quizForm.innerHTML = "";

  // make a shuffled copy of questions
  const shuffledQuestions = [...questions];
  shuffleArray(shuffledQuestions);

  // store shuffled questions + corrected answer indexes globally
  window.shuffledQuestions = shuffledQuestions.map(q => {
    const opts = [...q.options];
    shuffleArray(opts);
    const correctIndex = opts.indexOf(q.options[q.answer]);
    return { text: q.text, options: opts, answer: correctIndex };
  });

  // render
  window.shuffledQuestions.forEach((q, i) => {
    const block = document.createElement("div");
    block.id = `q${i}`;
    block.innerHTML = `
      <p><strong>${i + 1}. ${q.text}</strong></p>
      ${q.options.map((opt, j) =>
        `<label><input type="radio" name="q${i}" value="${j}"> ${opt}</label><br>`
      ).join("")}
    `;
    quizForm.appendChild(block);
  });
}

/* 3) Timer + submit */
let timerInterval;
let startTime;

function startTimer() {
  // Show quiz
  const container = document.getElementById("quizContainer");
  if (container) container.style.display = "block";

  // Build questions once the quiz is visible
  if (!window.shuffledQuestions || !Array.isArray(window.shuffledQuestions)) {
    buildQuiz();
  }

  // Hide start button to prevent double start
  const startBtn = document.getElementById("startBtn");
  if (startBtn) startBtn.style.display = "none";

  // Start clock
  startTime = Date.now();
  const timerDisplay = document.getElementById("timer");

  // Clear any previous interval just in case
  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    const elapsedMs = Date.now() - startTime;
    const seconds = Math.floor((elapsedMs / 1000) % 60);
    const minutes = Math.floor((elapsedMs / 1000 / 60) % 60);
    if (timerDisplay) {
      timerDisplay.innerText = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function submitAnswers() {
  stopTimer();

  const shuffledQuestions = window.shuffledQuestions || [];
  let score = 0;

  shuffledQuestions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const questionBlock = document.getElementById(`q${i}`);

    if (selected) {
      const selectedIndex = Number(selected.value);
      if (selectedIndex === q.answer) {
        score++;
        if (questionBlock) questionBlock.style.borderLeft = "4px solid green";
      } else {
        if (questionBlock) {
          questionBlock.style.borderLeft = "4px solid red";
          const feedback = document.createElement("p");
          feedback.style.color = "red";
          feedback.textContent = `❌ Correct answer: ${q.options[q.answer]}`;
          questionBlock.appendChild(feedback);
        }
      }
    } else {
      if (questionBlock) {
        questionBlock.style.borderLeft = "4px solid orange";
        const feedback = document.createElement("p");
        feedback.style.color = "orange";
        feedback.textContent = `⚠️ No answer selected. Correct: ${q.options[q.answer]}`;
        questionBlock.appendChild(feedback);
      }
    }
  });

  const resultEl = document.getElementById("result");
  if (resultEl) {
    resultEl.innerText = `You scored ${score} out of ${shuffledQuestions.length}`;
  }
}

/* 4) Expose functions for inline HTML handlers */
window.startTimer = startTimer;
window.submitAnswers = submitAnswers;

