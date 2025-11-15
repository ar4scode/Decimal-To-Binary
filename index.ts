function decimalToBinary(number: number) {
  let binaries: string[] = [];

  while (number > 0) {
    let bit: number = number % 2;
    binaries.push(String(bit));
    number = Math.floor(number / 2);
  }

  binaries.reverse();
  return binaries.join("");
}

console.log(decimalToBinary(10));
