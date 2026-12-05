import { readFile } from "node:fs/promises";

const world = "roygbv".repeat(100_000);
const program = await readFile("input.txt", "utf8").then((value) =>
  value.trim(),
);

function part01(prog: string = program) {
  let i = 0;
  let distance = 0;
  for (const char of world) {
    if (i === prog.length) {
      break;
    }

    if (char === prog[i]) {
      i++;
    }

    distance++;
  }

  distance--;

  console.log(distance);
}

function part02(prog: string = program) {
  const count = Array.from(prog).reduce<Record<string, number>>((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});

  const rearrangedProgram = `r${"r".repeat(count["r"])}${"v".repeat(count["v"])}${"b".repeat(count["b"])}${"g".repeat(count["g"])}${"y".repeat(count["y"])}${"o".repeat(count["o"])}`;

  part01(rearrangedProgram);
}

part01();
part02();
