import { readFile } from "node:fs/promises";

const data = await readFile("input.txt", "utf8");

const splitted = data.split("\n");
splitted.pop();

const countMap = splitted.reduce<Record<string, number>>((acc, number) => {
  acc[number] = (acc[number] || 0) + 1;
  return acc;
}, {});

let sorted = Object.entries(countMap).sort((a, b) => b[1] - a[1]);

// 3 most common
console.log(
  sorted
    .slice(0, 3)
    .map(([number, _]) => Number(number))
    .reduce((acc, number) => {
      acc *= number;
      return acc;
    }),
);

sorted = Object.entries(countMap).sort((a, b) => a[1] - b[1]);

// 3 least common
console.log(
  sorted
    .slice(0, 3)
    .map(([number, _]) => Number(number))
    .reduce((acc, number) => {
      acc *= number;
      return acc;
    }),
);
