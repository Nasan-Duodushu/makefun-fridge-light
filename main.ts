// The fridge light testifies: meatball, excuse, dog blamed, confession lit.
// Four required beats compressed under the 160-character ceiling.
import { mkdirSync, writeFileSync } from "node:fs";

class Testimony {
  hour: string;
  leftover: string;
  excuse: string;
  blamed: string;
  turn: string;
  constructor(hour: string, leftover: string, excuse: string, blamed: string, turn: string) {
    this.hour = hour;
    this.leftover = leftover;
    this.excuse = excuse;
    this.blamed = blamed;
    this.turn = turn;
  }
  render(): string {
    return `${this.hour}: you ate the last ${this.leftover} '${this.excuse},' blamed ${this.blamed} by breakfast — ${this.turn}.`;
  }
}

const line = new Testimony(
  "3 a.m.",
  "meatball",
  "to check it hadn't gone bad",
  "the dog",
  "darling, I lit the whole confession",
).render();

if ([...line].length > 160) throw new Error("over 160 chars");
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log([...line].length, line);
