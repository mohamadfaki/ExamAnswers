const validateEmail = (email) => {
  let Array = email.split("");

  const countOfAt = Array.filter((char) => char === "@").length;
  const countOfDot = Array.filter((char) => char === ".").length;
  if (countOfAt !== 1) {
    return false;
  } else if (countOfDot < 1) {
    return false;
  } else if (Array[0] === "@" || Array[Array.length - 1] === "@") {
    return false;
  } else if (Array.length > 256 || Array.length < 6) {
    return false;
  } else if (
    Array.lastIndexOf(".") < Array.indexOf("@") ||
    Array.lastIndexOf(".") > Array.length - 3
  ) {
    return false;
  } else if (
    Array.indexOf(".") + 1 == Array.indexOf("@") ||
    Array.indexOf("@") + 1 == Array.indexOf(".")
  ) {
    return false;
  } else {
    return true;
  }
};

console.log(validateEmail("jjj@ddd.dddds"));
console.log(validateEmail("jjj.@ddd.dddds"));
console.log(validateEmail("jjj@.ddd.dddds"));
console.log(validateEmail("j@jj@ddd.dddds"));
console.log(validateEmail("jj  j@ddd.dddds"));
console.log(validateEmail("jjj@ddd..dddds"));
