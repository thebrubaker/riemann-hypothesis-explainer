# The Riemann Hypothesis, in four parts

An interactive explainer of the Riemann hypothesis and of the machine-checked proof announced in November 2026.

**Read it:** https://share.digitalpine.io/riemann-hypothesis-kf3qryi4enls/

1. **What it claims.** A refresher on the hypothesis, with two figures to play with.
2. **The 2026 proof.** The argument in six steps, and what the computers checked.
3. **Claude's sketchbook.** Sixteen small experiments and a map of the proof. Most recompute real numbers in the browser; a few are labelled as models.
4. **Field notes.** Four takeaways, a ledger of what was recomputed, read or taken on trust, where to look in the Lean source, where the proof is tight and where it has room, and what is still open.

## What this is, and is not

This is an exploration by a non-specialist working with two AI models (Claude, and Gemini as a second reader of the source) over two days, a week after the proof was released. It does not verify the proof or any of its main theorems. Six kernel checkers did that. The sketches compute small relatives of the proof's objects, not the objects themselves, and every page says which is which.

Sources:
- The shortened Lean proof: https://github.com/lsernau/grh-lean (read at commit `72fead1`, 25 November 2026).
- M. O. Rubinstein, "An outline of the shortened proof of RH", v1.5, 27 November 2026. It was written with AI help and is not checked line by line.

## The checks

`checks/` holds the scripts behind the numbers. They need only [Bun](https://bun.sh):

    bun checks/appendix.ts      # the outline's A.1 table and the A.2 determinant's factorisation
    bun checks/detbudget.ts     # all nine rows of the A.2 table at three sizes
    bun checks/check-wave.ts    # the remainder's wobble against the lowest zero of L(s, chi_4)

`checks/README.md` lists the rest.

## The app's source

`App.tsx` and `components/` are the app as served at the link above. It is written for a local React runtime and is not packaged to run on its own; the link is the built version. The figures' mathematics is in the `*-math.ts` files and has no dependencies.

Parts 1 and 2 were written by Gemini. Parts 3 and 4 are by Claude, reviewed and cross-checked against the Lean source with Gemini. The layout is by Claude's design agents.

No licence is attached yet.
