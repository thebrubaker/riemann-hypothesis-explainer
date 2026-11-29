// The words of part 4, "Field notes". Sketch names must match SKETCHES in sketches.tsx.

export const LEAD =
  "A week-old proof, about 477,000 lines long, probed for two days by one person and two AI models. These are the notes: four things that now seem clear, an account of what was actually checked, where to look in the source, and what nobody has explained yet.";

export const TAKEAWAYS = [
  {
    picture: "wave",
    title: "Rigidity, not resonance",
    text: "The error in counting primes is a sum of waves, one for each zero. For a century and a half the hope was to find something that rings at those frequencies. The proof never listens to them. It shows that certain whole numbers cannot be too small, and that alone puts a ceiling over every wave.",
    opens: ["The curve the proof is about", "A ceiling with no floor, and one place to hide"],
  },
  {
    picture: "balance",
    title: "Cancel what you cannot measure",
    text: "About half of every number in the proof is beyond anyone’s control. The proof does not shrink that half. It arranges for the same unknown amount to appear on both sides of one comparison, where it drops out. That only works because the forced primes divide exactly as often as predicted, no more and no less.",
    opens: ["Cancelling the half we can’t measure", "A real determinant, piece by piece"],
  },
  {
    picture: "area",
    title: "A length against an area",
    text: "Each link added to the proof’s chain adds one share of signal. But the links have to be coupled, and coupling m of them costs about m × m. A length can only grow until its square meets the budget, and that is where the ½ comes from inside this proof.",
    opens: ["Why the cost is a square"],
  },
  {
    picture: "arrows",
    title: "Fermat’s machinery inside Chebyshev’s trick",
    text: "The frame of the proof is an idea from the 1850s: a whole number that primes are forced to divide. What makes it work is keeping primes out of a denominator, and that turns on stopping one kind of object from imitating another modulo a prime. The tools for that were built for Fermat’s Last Theorem.",
    opens: ["Where denominators come from", "A congruence you can check"],
  },
] as const;

export const LEDGER = [
  {
    column: "Recomputed here",
    items: [
      "The outline’s table comparing size with forced primes, at four sizes: 16 numbers, all matching to two decimals.",
      "Its 8 × 8 determinant table at three sizes: 27 numbers, all matching to one decimal, and the determinant’s full factorisation.",
      "That forced primes divide at the predicted rate: 926 checks on the square grid and 583 on a hexagonal one, none below it.",
      "Solution counts of the grid’s curve at every prime up to 2,000.",
      "The remainder for the square grid up to ten million, and the frequency of its wobble: 6.05, against a lowest zero at 6.02.",
      "Ramanujan’s congruence, for the first 200 terms and every modulus up to 1,000.",
    ],
  },
  {
    column: "Read in the Lean source",
    items: [
      "The statement of the main inequality.",
      "The statement of the theorem behind the floor.",
      "The definition of the sparse set, and two places it is used.",
      "The m by m table of losses behind the cost that binds.",
      "The bounds behind the three tight m² limits, and the one for the exchange grid.",
      "The size of every folder, in lines.",
    ],
  },
  {
    column: "Taken on trust",
    items: [
      "The proofs of the three main theorems.",
      "That the proof is correct. Six kernel checkers certify that. This exploration did not.",
      "Rubinstein’s outline wherever it was not recomputed. It was written with AI help and is not checked line by line.",
      "Most of what Gemini traced through the source beyond the lines listed below.",
    ],
  },
] as const;

export const SOURCE = "github.com/lsernau/grh-lean, readable edition, as it stood on 25 November 2026 (commit 72fead1). Paths are under grh/src.";

export const STOPS = [
  { where: "New/Reduction/MainInequality.lean, line 87", what: "The main cancellation: m times the remainder is at most a fixed error. Everything else exists to prove this line." },
  { where: "New/Congruences/GaloisRepresentations/RowsFromEigensystems.lean, lines 91–104", what: "The m by m table: one unit of loss for each pair of a lift and a step of the chain." },
  { where: "New/Reduction/Data/LevelAndTwists.lean, lines 166–172", what: "Where the ½ in that table comes from: a half-gap offset in how the weights are spaced." },
  { where: "New/Congruences/FitTwistsExist.lean, lines 135–140 and 231; New/Determinant/Twist/FitTwists.lean, line 153", what: "The wall: a loss proportional to m for each lift, against a budget divided by m." },
  { where: "New/Determinant/Twist/LongForms.lean, lines 108–112", what: "The exchange grid’s m × m turns, each of them cheap. This square does not bind." },
  { where: "New/Congruences/LocalLoss/Basic.lean, lines 245–274", what: "A 1946 construction from combinatorics at work inside the denominator bounds." },
] as const;

export const FALSE_TRAILS = [
  "We first took the exchange grid’s m² turns for the cost that sets the ½. They are real, and cheap. The costs that bind are elsewhere: in the denominators, in the size comparison for a single lift, and at one auxiliary prime.",
  "The ½ in the table of losses looked like the critical line turning up inside the machinery. It is a spacing choice.",
  "The folder the proof calls Supplement is not the outline’s appendix of worked examples. It is analysis used elsewhere in the proof.",
] as const;

export const QUESTIONS = [
  "Why do the zeros sit at the heights they do, and why does their spacing resemble that of random matrices? The proof does not touch this.",
  "Is a wall of the form m against m² forced on any proof of this shape, or is it a feature of this one? The zeros being on the line mean no such proof can do better than ½, but nobody has said why from the inside.",
  "Can 477,000 lines be distilled into an argument a person can hold in their head?",
] as const;

export const NOT_CLAIMED =
  "These notes do not claim that the proof was verified here, that any of its three main theorems was checked, or that the sketches compute the proof’s own objects. They compute small relatives of them. The scripts behind the first column, and this app’s source, are public at github.com/thebrubaker/riemann-hypothesis-explainer.";

// Section "Where the proof is tight, and where it has room". `read` says whether the cited lines were read for
// this page (true) or are reported by Gemini from its own reading of the source (false).
export const SLACK_LEAD =
  "The zeros are on the line, so the proof cannot have room to spare in its final exponent. Somewhere it has to be tight. Reading its inequalities for slack shows where: one limit, m² no larger than about x, is reached in three separate places, on both the ceiling and the floor, while much of the rest has room to burn. For anyone trying to shorten the proof, the first list is where savings are not to be had and the second is where a cruder argument would do.";

export const SLACK_SCALES =
  "The proof’s scales, from New/Reduction/Data/Sizes.lean, lines 12–25: m is about √x, x₁ is at least x to the millionth power, and b is at least x₁ to the millionth power.";

export const TIGHT = [
  { what: "The floor, prime by prime: denominators lost through congruences. A loss proportional to m for each lift, against a budget divided by m.", where: "New/Congruences/FitTwistsExist.lean, lines 135–140 and 231", read: true },
  { what: "The floor, in ordinary size: the comparison made for a single lift stretches lengths by an amount proportional to m, against the same budget.", where: "New/OneLift/LiftVolumeHeight.lean, lines 192–194 and 762–765", read: true },
  { what: "The ceiling: the loss allowed at one auxiliary prime is proportional to m, and the number of digits of that prime grows in proportion to m as well.", where: "New/UpperBound/Size/Estimates.lean, lines 316–320 and 379–382; New/Reduction/Data/Sizes.lean, line 25", read: true },
] as const;

export const ROOMY = [
  { what: "The exchange grid: m × m turns, each costing about x₁ times a fixed power of x, against a budget near b.", where: "New/Determinant/Twist/LongForms.lean, lines 108–112", read: true },
  { what: "The second cut-off: the classical prime number theorem, applied far out at x₁, leaves an error below x⁻² where about x to the power −½ would do.", where: "New/Reduction/OneSidedBound.lean; section 10 of the outline", read: false },
  { what: "Completing the family of arrows to a full basis: each missing direction costs about x₁² × b², but fewer than 4/b² of the directions are missing, which leaves about x₁² for each dimension, against b.", where: "New/Determinant/Twist/LongForms.lean, lines 226–241", read: true },
  { what: "Class-number, twist and related errors: fixed powers of x, some as large as x⁴⁰⁰⁰, against a budget larger than b.", where: "New/Congruences/FitTwistsExist.lean, lines 158–223", read: false },
] as const;

export const SLACK_CAVEAT =
  "Whether each of the three tight places is unavoidable in any proof of this kind is not established. What the source shows is that in this proof, as written, all three sit on the same limit. The map was drafted by Gemini from the Lean source, and the rows marked as read were then checked against it for this page.";
