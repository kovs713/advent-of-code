import { readFile } from "node:fs/promises";

const data = await readFile("input.txt", "utf8").then((value) =>
  value.trim().replaceAll("[", "").replaceAll("]", "").split(" "),
);

function calculate(number: number, instruction: string): number {
  if (instruction.includes("*")) {
    /* [*A] */
    return eval(String(number) + instruction);
  }

  if (instruction.includes("/")) {
    /* [/A] */
    return Math.floor(number / Number(instruction.replaceAll("/", "")));
  }

  if (instruction.includes("->")) {
    /* [A->B] */
    const A = instruction.split("->")[0];
    const B = instruction.split("->")[1];
    return Number(String(number).replaceAll(A, B));
  }

  if (instruction === "oct") {
    /* [oct] */
    let result = Number(number.toString(8));

    if (Number.isNaN(result)) return 0;
    return result;
  }

  if (instruction === "bksp") {
    /* [bksp] */
    if (number <= 9) {
      return 0;
    }
    return Number(String(number).slice(0, String(number).length - 1));
  } else {
    /* [A] */
    return Number(String(number) + instruction);
  }
}

function part01(inputs: string[]) {
  let step1 = 0;
  let step2 = 0;
  let step3 = 0;
  let set = new Set<number>();

  for (let i = 0; i < inputs.length; i++) {
    step1 = calculate(0, inputs[i]);
    if (Number.isNaN(step1)) continue;

    for (let j = 0; j < inputs.length; j++) {
      step2 = calculate(step1, inputs[j]);
      if (Number.isNaN(step2)) continue;

      for (let k = 0; k < inputs.length; k++) {
        step3 = calculate(step2, inputs[k]);
        if (Number.isNaN(step3)) continue;

        set.add(step3);
      }
    }
  }

  return Array.from(set).reduce((acc, number) => acc + number, 0);
}

function part02(inputs: string[]) {
  let visited = new Set<number>();

  function f(curr: number, btn: string) {
    curr = calculate(curr, btn);

    if (curr > 9999) return;
    if (visited.has(curr)) return;

    visited.add(curr);

    for (let button of inputs) {
      f(curr, button);
    }
  }

  for (let button of inputs) {
    f(0, button);
  }

  return Array.from(visited).reduce((acc, number) => acc + number, 0);
}

console.log(part01(data));
console.log(part02(data));
