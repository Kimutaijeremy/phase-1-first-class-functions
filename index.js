function receivesAFunction(callback) {
  callback();
}

function returnsANamedFunction() {
  function namedFunction() {
    return "I have a name!";
  }
  return namedFunction;
}

function returnsAnAnonymousFunction() {
  return function() {
    return "I’m anonymous!";
  };
}

module.exports = {
  receivesAFunction,
  returnsANamedFunction,
  returnsAnAnonymousFunction
};
