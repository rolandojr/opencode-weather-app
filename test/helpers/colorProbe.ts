import { bold, cyan, dim, green, red, yellow } from "../../src/utils/colors.ts";

console.log(
  JSON.stringify({
    bold: bold("x"),
    dim: dim("x"),
    red: red("x"),
    green: green("x"),
    yellow: yellow("x"),
    cyan: cyan("x"),
  }),
);
