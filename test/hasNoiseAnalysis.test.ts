import assert from "node:assert/strict";
import { hasNoiseAnalysis } from "../src/hasNoiseAnalysis.ts";

assert.equal(
  hasNoiseAnalysis(
    [
      ".noise characterization bench for RC filter",
      "V1 in 0 DC 5",
      "R1 in out 1k",
      "C1 out 0 1u",
      ".tran 1u 10u",
      ".end",
    ].join("\n")
  ),
  false
);

assert.equal(
  hasNoiseAnalysis(
    [
      "RC transient deck",
      "V1 in 0 DC 5",
      "R1 in out 1k",
      "* .noise v(out) V1 dec 10 1 1meg",
      ".control",
      ".noise v(out) V1 dec 10 1 1meg",
      ".endc",
      ".tran 1u 10u",
      ".end",
    ].join("\n")
  ),
  false
);

assert.equal(
  hasNoiseAnalysis(
    [
      "Basic RLC circuit",
      "V1 in 0 AC 1",
      "R1 in out 1k",
      "  .NOISE v(out) V1 dec 10 1 1meg",
      ".end",
    ].join("\n")
  ),
  true
);

console.log("hasNoiseAnalysis title-card and control-block regression test passed");
