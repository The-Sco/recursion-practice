const fibonacci = function (n) {
  console.log("This was printed recursively");
  if (n === 1) return [1];
  if (n === 2) return [1, 1];

  let prev = fibonacci(n - 1);
  const n1 = prev[prev.length - 1];
  const n2 = prev[prev.length - 2];

  const sum = n1 + n2;

  prev.push(sum);
  return prev;
};

const result = fibonacci(16);

console.log(result);
