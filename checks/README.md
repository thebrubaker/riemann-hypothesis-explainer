# Checks

The scripts behind the numbers in the sketchbook. Each prints what it computed; none writes a file.
Run one from this folder's parent with `bun checks/<name>.ts`.

| Script | What it reproduces |
|---|---|
| `lemn.ts` | Derivatives of the lemniscate sine; forced primes divide at the rate ⌊ap/(p²−1)⌋ (926 checks, none below); 157 first divides at order 101. |
| `hex.ts` | The same rate on a hexagonal grid (583 checks, none below). Not from a source. |
| `appendix.ts` | Outline appendix A.1 (size against the prime sum at n = 101, 201, 501, 1001) and the factorisation of the A.2 determinant at a = 5. |
| `detbudget.ts` | Outline appendix A.2: all nine rows of the 8 × 8 determinant table at a = 5, 101, 501. |
| `check-sliver.ts`, `check-length.ts`, `check-round.ts`, `check-deep.ts`, `check-behrend.ts` | The app's own modules against the values above, plus solution counts of y² = x³ − x to 2,000, Ramanujan's congruence modulo 691, and Behrend sets with no three-term progression. |
| `check-r.ts`, `check-wave.ts` | The remainder R₁(y) for the square grid to ten million, and the frequency of its wobble (6.05) against the lowest zero of L(s, χ₄) at 6.0209. |

The outline is Rubinstein's "An outline of the shortened proof of RH", v1.5, 27 November 2026, written with AI help
and not checked line by line. The Lean proof is github.com/lsernau/grh-lean, read at commit 72fead1.
