// A right Mã bố mẹ (step 5, parent-code.ts) gets one of these. The store accepts only proofs
// this module issued, and each one once, so no screen can make one up or keep reusing it.
// (A key needs no proof object: the store checks its hash against the paired keys.)
const issued = new WeakSet<object>();

export type CodeProof = { readonly kind: 'code' };

export function issueCodeProof(): CodeProof {
  const proof: CodeProof = Object.freeze({ kind: 'code' });
  issued.add(proof);
  return proof;
}

/** True once for a proof issued above; false for anything else, or the second time. */
export function spendCodeProof(proof: unknown): boolean {
  if (typeof proof !== 'object' || proof === null || !issued.has(proof)) return false;
  issued.delete(proof);
  return true;
}
