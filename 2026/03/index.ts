import { readFile } from "node:fs/promises";

const data = await readFile("input.txt", "utf8").then((value) =>
  value.trim().split("\n"),
);

// straight forward
function part01() {
  let count = 0;

  for (let x = 0; x < data[0].length; x++) {
    for (let y = 0; y < data.length; y++) {
      if (data[x][y] === "#") {
        for (let i = x + 1; i < data[0].length; i++) {
          if (
            data[i][y] === "#" &&
            data[x][y + x - i] === "#" &&
            data[i][y + x - i] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

// straight forward search by vertor coordinates diff
function part02() {
  let count = 0;
  let dx = 0;
  let dy = 0;
  let x3 = 0;
  let y3 = 0;
  let x4 = 0;
  let y4 = 0;

  for (let x1 = 0; x1 < data[0].length; x1++) {
    for (let y1 = 0; y1 < data.length; y1++) {
      if (data[y1][x1] === "#") {
        for (let x2 = 0; x2 < data[0].length; x2++) {
          for (let y2 = 0; y2 < data.length; y2++) {
            if (x1 !== x2 && y1 !== y2) {
              if (data[y2][x2] === "#") {
                dy = y2 - y1;
                dx = x2 - x1;

                y3 = y2 + dx;
                x3 = x2 - dy;

                y4 = y1 + dx;
                x4 = x1 - dy;

                if (
                  y3 < data.length &&
                  y3 >= 0 &&
                  y4 < data.length &&
                  y4 >= 0 &&
                  x3 < data[0].length &&
                  x4 >= 0 &&
                  x4 < data[0].length &&
                  x4 >= 0
                ) {
                  if (data[y3][x3] === "#" && data[y4][x4] === "#") {
                    count++;
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  // remove duplicates
  return count / 4 + part01();
}

console.log(part01());
console.log(part02());
