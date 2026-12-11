import { describe, expect, it } from "vitest";
import { acceptsAsProof, allRefused, isZeroKnowledge, nonProofCount } from "./proof";

describe("non-proofs", () => {
  it("refuses a matching hash and every stand-in", () => {
    expect(isZeroKnowledge(true)).toBe(false);
    expect(acceptsAsProof(true)).toBe(false);
    expect(nonProofCount()).toBe(4);
    expect(allRefused()).toBe(true);
  });
});
