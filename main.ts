// Your AI Therapist's Diagnosis — v1
// Writes one diagnosis, in a calm clinical voice, to /output/entry.txt.
// Nothing else: no randomness, no clock reads, no network.
// The output is deterministic by construction.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The diagnosis: a patient who apologises to things that cannot hear him,
// then thanks them for doing their job. The laugh lands on the last clause.
const DIAGNOSIS =
  "Diagnosis: acute apology syndrome. You said sorry to the automatic door, then thanked it for opening.";

// Runtime gate, mirroring the competition's own gate: the file must hold
// 1-200 characters (counted in code points, so multi-byte text is safe),
// and must not be whitespace-only. It must also be exactly one line:
// an embedded newline would still pass a character count but break the
// "single-line diagnosis" brief. Fail loudly instead of shipping
// an entry the scorer would refuse.
const chars = [...DIAGNOSIS].length;
if (chars < 1 || chars > 200 || DIAGNOSIS.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (DIAGNOSIS.includes("\n") || DIAGNOSIS.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DIAGNOSIS, "utf8");

// Read-back check: the file on disk must hold exactly the diagnosis,
// byte for byte, with no trailing newline added.
if (readFileSync("/output/entry.txt", "utf8") !== DIAGNOSIS) {
  throw new Error("entry.txt does not match the diagnosis exactly");
}
