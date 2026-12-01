// Entry for the make.fun bounty "The Useless Invention Pitch Tank"
// (u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7).
//
// The task: pitch a completely useless everyday invention in one
// line of at most 200 characters, written by this program to
// /output/entry.txt. A sharp-tongued investor judge compares pitches
// two at a time on how funny and clever they are.
//
// Why this pitch: it names a specific product (MuteMic) and exactly
// what it uselessly does — a conference microphone that only switches
// on when nobody is speaking, so it records meetings in perfect
// silence. The absurdity is followed through to the end: the silence
// is not a bug but the product, and you are billed $49 a month for
// it. It opens by addressing the investors directly ("Investors,
// meet MuteMic"), stays deadpan throughout, sets up fast, wastes no
// words, and closes on its strongest beat — paying monthly for
// nothing. One clean sentence, one vivid picture: a boardroom full of
// people talking while the mic waits politely for them to stop.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Investors, meet MuteMic: the conference mic that only switches on when nobody is speaking, so your meetings are finally recorded in perfect silence, billed at $49 a month.";

// The gate allows 1 to 200 characters of UTF-8 text, not only
// whitespace, in a single line. Count code points, not UTF-16 code
// units, so the check matches the gate even for non-ASCII text.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`Line is ${chars} characters; the gate needs 1-200.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
// No control characters: the gate counts visible text, and a stray
// control byte would silently change what the judge reads.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Line must not contain control characters.");
}
// No leading or trailing whitespace: padding would count toward the
// 200-character gate while adding nothing to the pitch, and a trailing
// space could make the "one clean sentence" check pass on a line the
// judge reads with a visible gap at the end.
if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace.");
}
// The pitch must name the invention: a nameless gadget reads as a
// generic complaint, not a product an investor could (not) buy.
if (!LINE.includes("MuteMic")) {
  throw new Error("Line must name the invention (MuteMic).");
}
// Deadpan to the end: no exclamation marks, no questions — the joke
// lands because the pitch never breaks character, and a "!" would
// turn a straight-faced product pitch into a shout.
if (LINE.includes("!") || LINE.includes("?")) {
  throw new Error("Line must stay deadpan: no ! or ? allowed.");
}
// One clean sentence: a single terminal period, no second sentence
// hiding behind another full stop, and no padded double spaces.
if (!LINE.endsWith(".") || LINE.slice(0, -1).includes(".") || LINE.includes("  ")) {
  throw new Error("Line must be exactly one sentence with no padding.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and compare byte-for-byte, so a silent write
// failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt:`);
console.log(LINE);
