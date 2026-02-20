const readline = require("readline");
const charactersStack = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const allTags = ["[", "{", "(", "]", "}", ")"];
const openingTags = ["[", "{", "("];
const closingTags = ["]", "}", ")"];

rl.question("Insert a string: ", function (insertedString) {
  console.log(isValidBracketSequence(insertedString));

  rl.close();
});

const isValidBracketSequence = (input) => {
  let Array = input.split("");
  if (Array.length == 1 || Array.length == 0) {
    return false;
  }

  for (let i = 0; i < Array.length; i++) {
    if (allTags.includes(Array[i])) {
      if (charactersStack.length == 0 && closingTags.includes(Array[i])) {
        return false;
      } else if (openingTags.includes(Array[i])) {
        charactersStack.push(Array[i]);
      } else if (
        closingTags.includes(Array[i]) &&
        checkCompatibility(
          charactersStack[charactersStack.length - 1],
          Array[i],
        )
      ) {
        charactersStack.pop();
        if (charactersStack.length == 0 && i == Array.length - 1) {
          return true;
        }
      } else if (
        closingTags.includes(Array[i]) &&
        checkCompatibility(
          charactersStack[charactersStack?.length - 1],
          Array[i],
        ) == false
      ) {
        return false;
      }
    } else {
      continue;
    }
  }

  if (charactersStack.length > 0) {
    return false;
  }
};

const checkCompatibility = (first, second) => {
  if (first === "[" && second === "]") {
    return true;
  } else if (first === "{" && second === "}") {
    return true;
  } else if (first === "(" && second === ")") {
    return true;
  } else {
    return false;
  }
};
