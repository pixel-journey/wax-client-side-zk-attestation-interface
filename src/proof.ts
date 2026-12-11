/**
 * A refusal. This file does not implement a proof system.
 * A matching hash is not zero knowledge. Nothing is attested.
 */

export type Refusal = {
  proof: false;
  zeroKnowledge: false;
  signature: "not-checked";
  why: string;
};

export const REFUSAL_WHY =
  "This package does not create or verify a zero-knowledge proof. A matching hash is not zero knowledge.";

export function attestation(): Refusal {
  return {
    proof: false,
    zeroKnowledge: false,
    signature: "not-checked",
    why: REFUSAL_WHY,
  };
}

/** Always false. A hash match does not become a proof. */
export function isZeroKnowledge(_hashMatched: boolean): boolean {
  return attestation().zeroKnowledge;
}

/** Always false, including when the caller claims a matching hash. */
export function acceptsAsProof(hashMatched: boolean): false {
  void hashMatched;
  return attestation().proof;
}

export type NonProof = {
  id: string;
  looksLike: string;
  isProof: false;
};

/** Things learners often confuse with a zero-knowledge proof. None of them are. */
export function nonProofs(): readonly NonProof[] {
  return [
    { id: "sha256-match", looksLike: "SHA-256 of a claim matches a published digest", isProof: false },
    { id: "field-drop", looksLike: "A secret field was omitted from a JSON object", isProof: false },
    { id: "salted-commit", looksLike: "A salted commitment opens to the same value", isProof: false },
    { id: "boolean-flag", looksLike: "A client sets proof: true in its own response", isProof: false },
  ];
}

export function nonProofCount(): number {
  return nonProofs().length;
}

/** True when every listed stand-in is still marked not a proof. */
export function allRefused(): boolean {
  const row = attestation();
  return row.proof === false && row.zeroKnowledge === false && nonProofs().every((item) => item.isProof === false);
}
