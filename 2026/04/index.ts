import { readFile } from "node:fs/promises";

const data = await readFile("input.txt", "utf8").then((value) => value.trim());

function good(code: string, x: number) {
  let g = Array(x).fill(null);

  for (let [index, c] of code.split("").entries()) {
    if (c === "?") continue;
    if (g[index % x] === null) {
      g[index % x] = c;
    }
    if (g[index % x] !== c) {
      return false;
    }
  }
  return true;
}

function part01(inputs: string) {
  let start = 0;
  let end = 0;
  let index = 0;
  // let lines = inputs;
  let lines = inputs.split("\n");
  let length = lines.length;
  console.log(lines);

  // filter outer "?" cuz they make no sense
  for (let line of lines) {
    start = 0;
    end = line.length - 1;

    while (line[start] === "?") start++;
    while (line[end] === "?") end--;
    lines[index] = line.slice(start, end + 1);

    index++;
  }

  // filter out "???" and "b????b" kinda lines
  const stripedLines = lines.filter(
    (item) =>
      item.length > 1 && new Set(item.replaceAll("?", "").split("")).size !== 1,
  );

  // count that striped "????" as many ones
  const initialLength = length;
  const stripedLength = stripedLines.length;
  let total = initialLength - stripedLength;

  for (let line of stripedLines) {
    for (let x = 1; x <= stripedLines.length + 1; x++) {
      if (good(line, x)) {
        total += x;
        break;
      }
    }
  }

  return total;
}

function part02(inputs: string) {
  let line = inputs.replaceAll("\n", "");
  let total = 0;
  for (let x = 1; x <= line.length + 1; x++) {
    if (good(line, x)) {
      total += x;
      break;
    }
  }

  return total;
}

console.log(part01(data));
console.log(part02(data));
