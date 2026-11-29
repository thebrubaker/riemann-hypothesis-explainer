import type { ReactNode } from "react";
import { Balance } from "./balance";
import { Chebyshev } from "./chebyshev";
import { Gram } from "./gram";
import { Landau } from "./landau";
import { ProseBlock, Quotation, StepHeading } from "./layout";
import { ProofClampDemo, ProofStoryboard } from "./proof-machine";
import { Squeeze } from "./squeeze";
import { Staircase } from "./staircase";
import { Strip } from "./strip";
import { Twist } from "./twist";
import { Verified } from "./verified";
import { Watch } from "./watch";

export function QuestionPart() {
  return (
    <>
          <div className="lg:col-span-2">
            <p className="text-label text-faint uppercase">Riemann, 1859 · Alpöge &amp; Claude, 2026</p>
            <h1 className="mt-4 text-display font-light text-foreground max-sm:text-headline">The Riemann Hypothesis</h1>
          </div>

          <ProseBlock lede>
            Prime numbers look scattered at random, yet Bernhard Riemann discovered they obey a hidden music — a sum of
            smooth waves, one for each zero of his zeta function. The Riemann Hypothesis says every one of those zeros
            sits on a single vertical line, keeping the primes as evenly spaced as mathematically possible.
          </ProseBlock>

          <ProseBlock
            note="Every chart in this guide computes real numbers live in your browser: actual prime counts up to a million, Euler–Maclaurin evaluations of ζ(s), exact prime factorizations, and the scaling trade-offs from the 2026 proof."
          >
            For 167 years it was math’s most famous unsolved problem. In November 2026, Levent Alpöge and Claude
            released a complete, machine-checked proof written in Lean. Here is what the hypothesis actually claims — and
            how the new proof reaches that line in six interactive steps.
          </ProseBlock>

          <Watch
            label="Watch first"
            videos={[
              { id: "8HBDE-msUjw", title: "We’re 99.9% sure this pattern is true, but no one can prove it", by: "Veritasium" },
              { id: "sD0NjbwqlYw", title: "But what is the Riemann hypothesis? Visualizing the zeta function", by: "3Blue1Brown" },
            ]}
            reading={{ href: "https://www.3blue1brown.com/lessons/zeta/", title: "3Blue1Brown’s written lesson on the zeta function" }}
          />

          {/* SECTION 01 */}
          <section className="mt-8 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
            <div id="staircase" className="scroll-mt-20 lg:col-start-1">
              <p className="text-label text-faint uppercase">01 · Primes as waves</p>
              <h2 className="mt-2 text-headline font-light text-foreground">Rebuild the primes one zero at a time</h2>
            </div>

            <ProseBlock
              note={
                <>
                  The grey curve is Chebyshev’s function ψ(x): it steps up by log p at every prime p and prime power p
                  <sup>k</sup> (such as 4, 8, and 9). That weighting turns the jagged prime count into a staircase whose
                  average slope is simply the line y = x.
                </>
              }
            >
              If you walk along the number line and take a step upward whenever you pass a prime, you get a jagged
              staircase. A straight diagonal line captures the overall trend, but it smooths right over every individual
              step.
            </ProseBlock>

            <ProseBlock>
              Riemann found an exact formula for the difference between the straight line and the staircase: it is a sum
              of waves, one wave for each zero of his zeta function. Start at zero waves and slide the counter upward —
              as the waves stack together, they carve out the exact steps of the primes.
            </ProseBlock>

            <Staircase />

            <ProseBlock>
              Each zero’s horizontal position controls how tall its wave grows. A zero sitting on the line at ½ adds a
              gentle wave roughly √x tall. A zero sitting farther to the right would add a much taller wave that
              overwhelms the others — pushing the prime count wildly above and below its trend.
            </ProseBlock>
          </section>

          {/* SECTION 02 */}
          <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
            <div id="zeta" className="scroll-mt-20 lg:col-start-1">
              <p className="text-label text-faint uppercase">02 · The zeta function</p>
              <h2 className="mt-2 text-headline font-light text-foreground">Drag a point through the critical strip</h2>
            </div>

            <ProseBlock
              note={
                <>
                  For inputs with real part greater than 1, ζ(s) is the infinite sum 1 + 1/2<sup>s</sup> + 1/3
                  <sup>s</sup> + ⋯. Analytic continuation smoothly extends it into the critical strip between 0 and 1,
                  where all the interesting zeros live.
                </>
              }
            >
              Think of Riemann’s zeta function ζ(s) as a map from one flat plane of complex numbers to another. On the
              left is the input s inside the shaded “critical strip” between 0 and 1. On the right is the looping path
              that ζ(s) traces as you climb straight upward.
            </ProseBlock>

            <ProseBlock>
              Whenever that curve passes directly through the dot at 0, the input s is a zero. Try climbing along the
              dashed center line at ½, then drag slightly left or right — the loops immediately pull away and miss 0.
              The Riemann Hypothesis says every nontrivial zero in the strip sits on that exact line, all the way to
              infinity.
            </ProseBlock>

            <Strip />
          </section>
    </>
  );
}

export function ProofPart({ toQuestion }: { toQuestion: ReactNode }) {
  return (
    <>
          {/* SECTION 03 */}
          <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
            <div id="proof" className="scroll-mt-20 lg:col-start-1">
              <p className="text-label text-faint uppercase">01 · The 2026 proof</p>
              <h2 className="mt-2 text-headline font-light text-foreground">How the new proof reaches ½</h2>
            </div>

            <ProseBlock
              note="Because Alpöge released the proof purely as Lean code (175,187 files) rather than a prose paper, mathematicians have been extracting the underlying human argument from a shortened edition. The steps below follow Michael Rubinstein’s outline v1.5 (27 Nov 2026), which was written with AI help and has not yet been checked line by line."
            >
              On 20 November 2026, Levent Alpöge announced a proof of the Riemann Hypothesis found in collaboration with
              Claude and formalized completely in Lean, a language checked mechanically by computer. Six kernel
              checkers accept every line — even though no human has read the entire proof from start to finish yet.
            </ProseBlock>

            <ProseBlock>
              Surprisingly, the proof does not attack the zeros directly. Instead, it goes back to the prime staircase
              from {toQuestion} and builds a six-step machine that forces the prime-count error to stay small enough that
              no off-line zero can survive.
            </ProseBlock>

            <ProofClampDemo />

            <ProseBlock
              note="Because no mathematician has read all of the Lean code line by line yet, each card marks how much humans have unpacked so far: Textbook math (classical), In the outline (worked out in Rubinstein’s guide), or Lean only (machine-checked, prose still a sketch)."
            >
              Building that +√x clamp takes six steps. Here is the whole argument at a glance before we break down each
              step with its own interactive figure:
            </ProseBlock>

            <ProofStoryboard />

            {/* STEP 1 */}
            <StepHeading
              id="step-1"
              number={1}
              title="Only the ceiling matters"
              source="Landau, 1905"
              grasp="textbook"
            />

            <ProseBlock
              note="In the figure, the hypothetical zero sits at height t = 17 (where ζ actually has no zero). The true ceiling allows tiny logarithmic factors on top of √x; it is drawn flat here so you can see the growth clearly."
            >
              You might think proving the primes stay close to their trend requires bounding the error from both above
              and below. Edmund Landau proved in 1905 that you only need a ceiling.
            </ProseBlock>

            <ProseBlock>
              The reason is wave symmetry: a zero off the critical line adds a wave that oscillates equally above and
              below zero, growing faster than √x. It cannot dip wildly low without also spiking wildly high. So if you
              can prove the prime count never overshoots its trend by much more than √x, every off-line zero is ruled
              out in one shot.
            </ProseBlock>

            <Landau />

            {/* STEP 2 */}
            <StepHeading
              id="step-2"
              number={2}
              title="Count a friendlier half of the primes"
              source="Outline §2–4"
              grasp="outlined"
            />

            <ProseBlock
              note="Specifically, the proof picks a prime d that leaves remainder 9239 when divided by 18480. That technical congruence forces 2, 3, 5, 7, and 11 to split (notice the first five teeth always point down). The full proof also filters to prime powers ≡ 1 (mod 18480), omitted below 300 where none occur."
            >
              The algebraic engine in Step 3 cannot grab onto all primes at once — it only catches primes that stay
              indivisible when you expand your number system to include √−d. Think of how 5 splits into (2 + i)(2 − i)
              once you allow i = √−1, whereas 3 stays stubbornly prime.
            </ProseBlock>

            <ProseBlock>
              Roughly half of all primes stay prime in ℚ(√−d). If you skip the ones that split and count the remaining
              half twice each, you get a new staircase that follows the same straight trend. Switching sums introduces a
              second family of zeros (from a twisted L-function), but standard zero-density estimates guarantee that
              almost any choice of d keeps those extra zeros out of the way — with nothing as strong as the Riemann
              Hypothesis assumed.
            </ProseBlock>

            <Twist />

            {/* STEP 3 */}
            <StepHeading
              id="step-3"
              number={3}
              title="Catch primes inside one number"
              source="Chebyshev, 1850s · Outline §5–7"
              grasp="outlined"
            />

            <ProseBlock
              note="Why does every prime between n and 2n divide (2n choose n) = (2n)! / (n! · n!)? Because it shows up as a factor in the numerator (2n)!, while it is too big to appear in n! and get cancelled out."
            >
              How do you put a ceiling on a sum over primes? Pafnuty Chebyshev showed a wonderfully simple trick in the
              1850s: build a single whole number that every target prime is forced to divide, and also know how big that
              number can be. Because the product of those primes cannot exceed the number itself, you immediately cap how
              many primes can exist.
            </ProseBlock>

            <ProseBlock
              note="In Legendre’s formula for (2n choose n), rounding floors throw away fractional parts at every prime power, leaving room for smaller primes. Derivatives of CM theta functions incur that rounding loss only once per prime."
            >
              Chebyshev used the central binomial (2n choose n), which is always smaller than 4ⁿ. Try sliding n below
              and you will see the limitation: smaller primes take up too much leftover space inside the number, so the
              bound stays coarse. The 2026 proof replaces binomials with derivatives of theta functions with complex
              multiplication — numbers that are forced to be divisible by the Step 2 primes while carrying far less
              smaller-prime baggage.
            </ProseBlock>

            <Chebyshev />

            {/* STEP 4 */}
            <StepHeading
              id="step-4"
              number={4}
              title="Pack many vectors into one determinant"
              source="Outline §8–9"
              grasp="outlined"
            />

            <ProseBlock
              note="In the proof, these two arrows in the plane stand in for many high-dimensional vectors whose entries are algebraic numbers (and can carry denominators, which Step 5 must pay to clear)."
            >
              Even with better numbers from Step 3, no single candidate number is pure enough on its own — in the outline’s
              test models, the target primes still account for only about half of its size. Worse, the remaining baseline
              size is an enormous quantity we call h that nobody knows how to compute directly.
            </ProseBlock>

            <ProseBlock>
              The solution is to pack many of these numbers into vectors and measure their combined volume — a
              determinant. A determinant is naturally sandwiched from both sides: it can never exceed the product of the
              vectors’ lengths (the ceiling), and as long as the vectors sit on a whole-number grid without collapsing
              flat, its volume is at least one grid cell (the floor). Crucially, that unknown baseline h enters the
              ceiling and the floor identically and cancels right out.
            </ProseBlock>

            <Gram />

            {/* STEP 5 */}
            <StepHeading
              id="step-5"
              number={5}
              title="Chain √x lifts together"
              source="Outline §10 · the new idea"
              grasp="outlined"
            />

            <ProseBlock
              note="Over polynomials (function fields), Sergei Stepanov’s classic proof of the analogue of Riemann gets its power by constructing zeros of high multiplicity — which requires taking derivatives. Whole numbers have no derivatives; the chain of m theta lifts plays that exact role."
            >
              One determinant counts the primes’ divisibility once, which still leaves a fixed error standing in the
              way. If you could force the same primes to divide your determinant m times over, that fixed error gets
              split across all m copies — shrinking as 1/m.
            </ProseBlock>

            <ProseBlock
              note="Constants and powers of log x are omitted in the plot. Both scaling rates (1/m and m/x) come from §10 of Rubinstein’s outline, which cites the Lean formalization for them."
            >
              That is the breakthrough of the 2026 proof: chaining together m “theta lifts.” Every extra link dilutes
              the fixed error further, but keeping all the numbers integral across a longer chain carries a bookkeeping
              cost that grows like m² overall — or m/x per link. When Alpöge and Claude asked how long the chain should
              be, Claude suggested m = √x.
            </ProseBlock>

            <Quotation by="Levent Alpöge, writing afterward">And yet, what else could it be?</Quotation>

            <Balance />

            <ProseBlock>
              Look at where the two curves cross in the plot: when m = √x, the falling error (1/m) and the rising cost
              (m/x) meet at the exact bottom of the valley, giving a total bound proportional to x<sup>−½</sup>. That
              exponent of ½ is the ½ of the critical line.
            </ProseBlock>

            {/* STEP 6 */}
            <StepHeading
              id="step-6"
              number={6}
              title="Three theorems close the trap"
              source="Outline §11–14"
              grasp="lean"
            />

            <ProseBlock
              note="Drawn for x = 10,000 in the units of Step 5, with constants omitted. Most of the Lean proof’s length lives inside Theorem C, which draws on L-values, Galois representations, p-adic Hodge theory, and Euler systems."
            >
              All the heavy machinery of the Lean proof exists to establish three facts about the lifted forms (the
              high-dimensional vectors produced by Step 5’s chain):
            </ProseBlock>

            <div className="lg:col-span-2 lg:grid lg:grid-cols-subgrid">
              <ol className="space-y-2.5 border-l border-border pl-5 text-prose text-soft">
                <li>
                  <span className="text-foreground">Theorem A (Short):</span> the lifted vectors are short — and the
                  larger the prime-count error is, the shorter they are forced to be, pulling the ceiling down m times
                  faster.
                </li>
                <li>
                  <span className="text-foreground">Theorem B (Enough):</span> there are enough of these short vectors
                  to fill out the space and form a non-zero determinant.
                </li>
                <li>
                  <span className="text-foreground">Theorem C (Long):</span> vectors with whole-number arithmetic cannot
                  all shrink below a fixed floor set by the lattice.
                </li>
              </ol>
            </div>

            <ProseBlock>
              Both the ceiling (from A and B) and the floor (from C) measure the exact same determinant relative to
              Step 4’s enormous baseline h, so h drops out completely. Anywhere the sloping ceiling would dip below the
              horizontal floor is a contradiction — ruling out any prime-count error past that crossing point, and
              sealing Step 1’s ceiling.
            </ProseBlock>

            <Squeeze />
          </section>

          {/* SECTION 04 */}
          <section className="mt-10 grid gap-y-6 lg:col-span-2 lg:grid-cols-subgrid">
            <div id="verified" className="scroll-mt-20 lg:col-start-1">
              <p className="text-label text-faint uppercase">02 · Checked by machine</p>
              <h2 className="mt-2 text-headline font-light text-foreground">One extraordinary week in November</h2>
            </div>

            <ProseBlock>
              Before November 2026, computers had checked the first ten trillion zeros of ζ(s) and found every single
              one on the critical line. In the span of seven days, a machine-verified proof settled the rest — and
              shrank by more than two hundred times as mathematicians and AI models began distilling it.
            </ProseBlock>

            <Verified />

            <ProseBlock lede>
              The computer check is the settled part: the logic holds from first axioms to the final theorem. What has
              only just begun is the human work — turning 76,000 lines of formal Lean into an insight mathematicians can
              hold in their heads.
            </ProseBlock>
          </section>

          <Watch
            label="Also watch"
            videos={[
              {
                id: "zSGBxRjzyb8",
                title: "How AI Helped Prove the Riemann Hypothesis and What Comes Next",
                by: "From First Principles · 26 November 2026",
              },
            ]}
          />
    </>
  );
}
