import type { ReactNode } from "react";
import { Behrend } from "./behrend";
import { Cancel } from "./cancel";
import { Ceiling } from "./ceiling";
import { Congruence } from "./congruence";
import { Counts } from "./counts";
import { Denominator } from "./denominator";
import { Cover } from "./cover";
import { DetWeigh } from "./det-weigh";
import { GridPrimes } from "./grid-primes";
import { Length } from "./length";
import { Lines } from "./lines";
import { Product } from "./product";
import { Remainder } from "./remainder";
import { Round } from "./round";
import { Sliver } from "./sliver";
import { Turns } from "./turns";
import { Unfold } from "./unfold";

const OUTLINE = "Rubinstein’s outline of the proof (written with AI help, not yet checked line by line)";

const link = "text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";

function Sketch({
  title,
  lead,
  before,
  figure,
  after,
  notes,
}: {
  title: string;
  lead: ReactNode;
  before: ReactNode;
  figure: ReactNode;
  after: ReactNode;
  notes: ReactNode;
}) {
  return (
    <article className="space-y-12">
      <header>
        <h1 className="text-display font-light">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-soft">{lead}</p>
        <div className="mt-5 max-w-xl space-y-5 text-prose text-soft">{before}</div>
      </header>
      {figure}
      <section className="max-w-xl space-y-5 text-prose text-soft">{after}</section>
      <footer className="max-w-xl space-y-3 border-t border-border pt-8 text-sm text-faint">{notes}</footer>
    </article>
  );
}

function GridSketch() {
  return (
    <Sketch
      title="How a grid sorts the primes"
      lead={
        <>
          The 2026 proof of the Riemann hypothesis needs whole numbers that about half the primes are forced to divide,
          while the other half stay out. Chebyshev’s older trick used a number that every prime in a range divides, so
          this is a pickier version of the same idea. Numbers like that can be built from a grid of points.
        </>
      }
      before={
        <p>
          Take a grid of points in the plane and a smooth function that repeats on it, identical in every cell. Its
          derivatives at the centre are whole numbers that grow quickly, and the first few are shown at the top right of
          the figure. Each row tracks one prime: the staircase shows how many times that prime divides the derivative of
          order a.
        </p>
      }
      figure={<GridPrimes />}
      after={
        <>
          <p>
            Click a prime to draw a circle of radius √p around the centre. If the circle lands on grid points, as it
            does for 5 = 1² + 2² on the square grid, that prime’s staircase stays flat. If the circle misses every
            point, the prime is forced in and picks up roughly one more factor every p steps of a. Switch to the
            hexagonal grid and the sorting changes: 5 starts climbing and 7 goes flat.
          </p>
          <p>
            That split is where a whole-number argument gets its floor. Add up the forced primes, each weighted by how
            fast its staircase climbs, and you have the least size these numbers can be, while the function’s smoothness
            caps their size from above. (Later, when the proof divides those forced primes out, extra divisibility pulls
            its ceiling down instead.) In the{" "}
            <a href="?part=proof" className={link}>
              step-by-step guide
            </a>
            , the sum over forced primes is step 2 and the squeeze between floor and ceiling is steps 4 to 6.
          </p>
        </>
      }
      notes={
        <>
          <p>
            The square grid is the worked example in section 6 of {OUTLINE}. The proof itself uses a grid built from
            √−d, chosen so that 2, 3, 5, 7 and 11 all stay flat. Reading step 2’s sum as this floor follows the
            outline’s equation 6.13.
          </p>
          <p>
            Everything here is computed in your browser, up to derivative order 241. On the square grid the predicted
            rate of climb is a theorem the outline cites. On the hexagonal grid it is a guess tested here, not a result
            taken from a source. The dotted row on the hexagonal grid is 3, which that grid is built on and which
            divides for a separate reason.
          </p>
        </>
      }
    />
  );
}

function SliverSketch() {
  return (
    <Sketch
      title="Two measurements that almost agree"
      lead={
        <>
          In “How a grid sorts the primes”, a grid forced about half the primes into a list of whole numbers. Here one of those
          numbers is measured two ways on the square grid: how big it is once n! is divided out, and how much the
          forced primes alone guarantee. The two come out almost identical.
        </>
      }
      before={
        <p>
          The upper chart plots both against n, the order of the derivative, as logarithms. The dark line is the size,
          which is set by how close the function’s nearest blow-up point sits to the centre, with no primes involved.
          The thick grey line under it adds up only the factors the forced primes are guaranteed to contribute. The
          lower chart magnifies the gap between them.
        </p>
      }
      figure={<Sliver />}
      after={
        <>
          <p>At n = 1001 the lines sit at 5,588.64 and 5,584.78, a gap of 3.86 that vanishes at full scale.</p>
          <p>
            Magnified, the gap drifts slowly upward and wobbles. The wobbles follow the forced primes arriving slightly
            ahead of or behind their expected pace: when they run ahead, the grey line rises and the gap narrows. So
            showing that the gap can only narrow so far would cap how far ahead the primes can run, and that kind of
            cap is what the proof wants.
          </p>
          <p>
            This chart does not prove anything yet. Dividing by n! roughly cancels the part of the number the forced
            primes don’t explain, which is why the lines meet, but it also turns whole numbers into fractions. A whole
            number divisible by D has to be at least D, while a fraction can be as small as it likes, so divisibility
            no longer limits the gap. To keep whole numbers, the proof has to deal with the unexplained part directly,
            as “A real determinant, piece by piece” and “Cancelling the half we can’t measure” will show. First, though,
            this chart leaves a puzzle: why do the two lines agree at all?
          </p>
        </>
      }
      notes={
        <>
          <p>
            This recomputes the table in appendix A.1 of {OUTLINE}, and matches it to two decimal places at n = 101,
            201, 501 and 1001.
          </p>
          <p>
            Both curves are natural logarithms. The size is the square of the n-th derivative of the lemniscate sine
            over n!, minus a term proportional to n that comes from the scale of this model and not from the primes.
            Following the outline, the prime 2 is counted with the forced primes.
          </p>
        </>
      }
    />
  );
}

function CancelSketch() {
  return (
    <Sketch
      title="Cancelling the half we can’t measure"
      lead={
        <>
          Without the division by n!, the forced primes account for only about half of each whole number from “How a
          grid sorts the primes”. The rest is a product of large primes that nobody knows how to control, the same
          obstacle that kept Chebyshev’s method from pinning the prime count down. As “A real determinant, piece by
          piece” showed on an 8 × 8 example, combining many of these numbers into a determinant leaves that half intact.
          So the proof does not try to measure it. It arranges for it to cancel.
        </>
      }
      before={
        <>
          <p>
            The proof turns its numbers into points on a grid in a space of very many dimensions, drawn here in two.
            Read each point as an arrow from the centre. Every cell of the grid has area 1, so two arrows that point in
            different directions cannot both fit inside a circle of radius less than 1, the dotted circle.
          </p>
          <p>
            The bars on the right compare two lengths, counted in doublings: the longest the proof’s size bound allows
            an arrow to be, and the shortest the grid requires. Both begin with the same hatched piece, the part nobody
            can measure, so only what sticks out past the dashed line matters. That overhang sets the radius of the
            solid circle on the left.
          </p>
          <p>
            The overhang starts with a fixed margin. If the forced primes ran ahead of schedule by some surplus, the
            top bar would be shorter by that surplus. The proof repeats its main step in a chain, and each link in the
            chain applies the surplus once more, at an overhead that grows with the square of the number of links.
          </p>
        </>
      }
      figure={<Cancel />}
      after={
        <>
          <p>
            Pick a surplus and drag the links slider up. As the surplus compounds, the top bar pulls back past the
            dashed line and the solid circle shrinks inside the dotted one. That contradicts the grid, so the surplus
            is ruled out. Push the links further and the overhead takes over and widens the circle again.
          </p>
          <p>
            In this model the primes are counted up to x = 10,000. With about √x = 100 links, any surplus above 2/√x =
            0.02 is ruled out, and nothing at or below that can be. That 1/√x is the square-root error the Riemann
            hypothesis predicts.
          </p>
          <p>
            The lower two sliders are there to show what does not matter. Squashing the grid crowds more points into
            the circle, but only along one line, so a second direction never fits inside radius 1. Lengthening the
            unknown part stretches both bars by the same amount and leaves the overhang alone. Since neither can change
            the outcome, the proof never has to compute them.
          </p>
          <p>
            Why is the unknown part the same in both bars? The top bar uses the fact that the forced primes divide at
            least as often as predicted. The bottom bar uses the opposite fact, that they divide no more often than
            that. The line under the figure in “How a grid sorts the primes” counts both: no case falls below the
            predicted rate, and nearly all sit exactly on it.
          </p>
        </>
      }
      notes={
        <>
          <p>
            This is a simplified model of the bookkeeping in sections 8 to 10 and appendix A.5 of {OUTLINE}, not a
            computation of the proof’s own objects. Logarithmic factors are dropped, lengths are counted in doublings,
            and two dimensions stand in for the real space. The 8 × 8 determinant is appendix A.2, and its
            factorization was recomputed for this page and matches.
          </p>
          <p>
            Theorems A, B and C of the proof supply what this model takes for granted: that short arrows exist, that
            enough of them point in independent directions, and that the grid’s minimum length holds for them. That the
            floor rests on the predicted rate being attained was traced through the proof’s Lean source with Gemini
            Neon, and the statements it pointed to were read for this page.
          </p>
        </>
      }
    />
  );
}

function LengthSketch() {
  return (
    <Sketch
      title="One length, measured three ways"
      lead={
        <>
          “Two measurements that almost agree” left a puzzle: why should the size of those derivatives match a sum over
          primes? Both are measuring the same thing, the length of one loop of a figure-eight curve.
        </>
      }
      before={
        <>
          <p>
            The repeating function on the square grid is the lemniscate sine, named after the figure-eight curve
            below. Start at the centre and walk along the curve, and the function gives your straight-line distance
            back to the centre. One full loop has length 2.622058.
          </p>
          <p>
            Two other quantities pin down the same number. One is the growth rate of the function’s derivatives, which
            settles on it after a few terms. The other is a weighted sum over the forced primes, the ones that leave a
            remainder of 3 when divided by 4. That route is much slower, and its estimate swings above and below the
            true length as more primes are included.
          </p>
        </>
      }
      figure={<Length />}
      after={
        <>
          <p>
            By the 21st derivative, the estimate matches all six decimal places shown. Counting forced primes up to
            ten million only gets to 2.622, and the chart shows why: the estimate keeps overshooting and undershooting
            as the cutoff grows. The Riemann hypothesis, along with its counterpart for primes sorted by their
            remainder on division by 4, predicts how fast those swings shrink: roughly like 1/√x when you count up to
            x.
          </p>
          <p>
            That is why the two lines in “Two measurements that almost agree” sit almost on top of each other. Both are governed by this
            one constant, the derivatives cleanly and the forced primes with noise. The narrow gap between them is the
            wobble in the chart above.
          </p>
        </>
      }
      notes={
        <>
          <p>
            All three numbers are computed in your browser. The curve is the lemniscate r² = cos 2θ, integrated
            numerically. Each derivative estimate is √2 times the fourth root of the ratio between successive non-zero
            terms of |Aₙ|/n!, which come every four orders. For the primes, sum (2 log p)/p over forced primes p ≤ x,
            with their odd powers and the powers of 2, subtract log x to get a constant c, and compute π/√(2·eᶜ).
          </p>
          <p>
            The identity linking these primes to the lemniscate is equations A.2 to A.4 in appendix A.1 of {OUTLINE}.
            The proof uses the same connection for its own grid, through the Chowla–Selberg formula.
          </p>
        </>
      }
    />
  );
}

function WeighSketch() {
  return (
    <Sketch
      title="A real determinant, piece by piece"
      lead={
        <>
          Packing many numbers from “How a grid sorts the primes” into a determinant might seem like a way to wash out
          the primes nobody can control. Here is a real example from the outline’s appendix: an 8 × 8 determinant,
          broken down by its prime factors so you can see how much each part contributes.
        </>
      }
      before={
        <>
          <p>
            Take fifteen consecutive non-zero numbers from “How a grid sorts the primes” and lay them out in an 8 × 8
            grid, shifting
            one step along the list for each new row. Its determinant is a single whole number hundreds or thousands of
            digits long. Because the proof works with squared lengths and volumes, the top bar plots the square of that
            determinant, as a logarithm, shaded by where its prime factors come from.
          </p>
          <p>
            Just as “Two measurements that almost agree” divided by n!, the proof measures lengths with factorial
            weights, which divides
            the squared determinant by a product of factorials. The hatched bar shows how much that division removes.
            Whatever remains is the number the proof calls H.
          </p>
        </>
      }
      figure={<DetWeigh />}
      after={
        <>
          <p>
            Drag the slider across the orders and one thing barely moves: the forced primes make up about half of the
            top bar, just as they did for a single number. Combining numbers into a determinant does not make the
            uncontrolled half go away, and at higher orders most of that half comes from primes above 3,000.
          </p>
          <p>
            The factorial weights strip away roughly the other half, leaving H close to the dotted line that marks the
            forced primes. Already at order 101, H sits below that line: it ends up smaller than the forced primes in
            its own numerator. No whole number can be smaller than one of its divisors, but H is a fraction, with those
            factorial weights in its denominator.
          </p>
          <p>
            That is why the proof cannot ignore denominators the way a whole-number argument could. Tracking them adds
            overhead at every step, and that overhead is what caps the chain in “Cancelling the half we can’t measure”
            at roughly √x links.
            The ceiling, computed from the lengths of the eight rows, stays above H across the whole range, by a margin
            that shrinks in proportion as the orders grow.
          </p>
        </>
      }
      notes={
        <>
          <p>
            This recomputes the table in appendix A.2 of {OUTLINE}. Every row matches the outline to one decimal place
            at the three starting orders it prints (5, 101 and 501).
          </p>
          <p>
            All values are natural logarithms. “Forced primes (guaranteed)” is the least that each entry’s forced-prime
            rate promises for the determinant, before any factoring is done. Primes below 3,000 are divided out one by
            one, and everything left over is grouped under primes ≥ 3,000.
          </p>
        </>
      }
    />
  );
}

function RoundSketch() {
  return (
    <Sketch
      title="Shrinking the rounding error"
      lead={
        <>
          Chebyshev’s method can only pin the primes down within a wide band, and the problem comes down to rounding. A
          prime can only divide a whole number a whole number of times, so any count built from divisibility is off by
          up to one factor. In Chebyshev’s number most primes divide once or not at all, so that one-factor uncertainty
          is the whole signal. The numbers from the grid are divided by each prime many times over, which shrinks it to
          a sliver.
        </>
      }
      before={
        <p>
          A forced prime p divides the grid’s number of order a roughly a/p times. The rounding error is at most one
          factor out of all of those, so its share of that prime’s contribution is 1 divided by the count. The chart
          plots that share for each forced prime up to the order. For Chebyshev’s number, nearly every prime would sit
          on the line at 100%.
        </p>
      }
      figure={<Round />}
      after={
        <>
          <p>
            For small primes, one factor barely registers. At order 1,001 the prime 3 divides the number 375 times, so
            a single factor is under 0.3% of its contribution. Near the right edge, where p is close to the order, a
            prime divides only once and the rounding share reaches 100%.
          </p>
          <p>
            The bottom row of the readout combines that share across all forced primes up to the limit you set. Raise
            the order or lower the prime limit and the combined share drops, roughly in proportion to the limit divided
            by the order. In the proof itself the order is vastly larger than the prime limit, so every prime the proof
            cares about sits far to the left of this chart, where the rounding error is negligible.
          </p>
        </>
      }
      notes={
        <>
          <p>
            Every count here is computed directly, by dividing a number from “How a grid sorts the primes” by each prime
            until it no longer divides. The combined share is weighted by log p, so a factor of a larger prime counts for more than
            a factor of a small one.
          </p>
          <p>
            The diagnosis of Chebyshev’s method as a rounding problem, and the proof’s use of an order much larger than
            its prime limit, come from section 5 of {OUTLINE}. The chart itself is original to this page.
          </p>
        </>
      }
    />
  );
}

function ProductSketch() {
  return (
    <Sketch
      title="A fraction’s size, counted at every prime"
      lead={
        <>
          The floor in the proof rests on a fact about fractions that is easy to state and to play with. Measure a
          fraction’s size the ordinary way, then measure it again at each prime, and the measurements always multiply
          to exactly 1.
        </>
      }
      before={
        <p>
          At a prime p, a number counts as small when p divides it many times, and as large when p sits in its
          denominator. Each slider sets how many times one prime divides the fraction, and a negative setting puts
          that prime in the denominator. The dark bar is the ordinary size, as a logarithm, and the grey bars are the
          sizes at the primes. Sizes below 1 stack to the left and sizes above 1 to the right.
        </p>
      }
      figure={<Product />}
      after={
        <>
          <p>
            However the sliders are set, the two stacks come out exactly the same length. A
            whole number has nothing in its denominator, so no prime sees it as large, and its ordinary size cannot
            drop below 1. A fraction can be small, but only by having primes underneath to pay for it.
          </p>
          <p>
            So if you can limit a number’s denominator, you have limited how small it can be. The proof’s floor works
            the same way on the determinant from “A real determinant, piece by piece”: bound its denominator one prime
            at a time, and a lower bound on its size follows.
          </p>
        </>
      }
      notes={
        <p>
          This is the product formula for ordinary fractions. The proof applies its counterpart for a larger number
          system, described in section 14 of {OUTLINE}. This sketch shows the principle and nothing of that proof.
        </p>
      }
    />
  );
}

function CountsSketch() {
  return (
    <Sketch
      title="What a Galois representation remembers"
      lead={
        <>
          The hardest step of the proof leans on objects called Galois representations. Stripped down, one of them is
          a record of how a single equation behaves modulo every prime. This sketch builds that record for the
          equation behind the square grid.
        </>
      }
      before={
        <p>
          The equation is y² = x³ − x. For a prime p, try every pair of remainders (x, y) modulo p and count the pairs
          that satisfy it. The left panel plots them. There are about p of them, and the number to watch is the
          shortfall, how far the count falls below p.
        </p>
      }
      figure={<Counts />}
      after={
        <>
          <p>
            At every prime that leaves a remainder of 3 when divided by 4, the shortfall is exactly zero. At every other
            prime it is twice the x-coordinate of a grid point on the circle of radius √p, the same circle as in “How a
            grid sorts the primes”. Counting solutions and looking at the grid give the same number, prime after prime.
          </p>
          <p>
            A Galois representation is the single object that produces all of these shortfalls at once. To each prime
            it assigns a small matrix, and the shortfall is the sum of that matrix’s diagonal. The proof uses larger
            versions, attached to the objects in its determinant, to limit congruences like the one in “A congruence you
            can check”.
          </p>
        </>
      }
      notes={
        <>
          <p>
            Every count is brute force, checked here for all primes up to 2,000: zero at each prime of the first kind,
            and never more than 2√p in size. This curve is special. Its symmetry under the grid’s quarter turn is why
            its record has so simple a formula, and most equations have none.
          </p>
          <p>
            That the proof uses Galois representations to bound congruences is from section 14 of {OUTLINE}. The
            matrices themselves are not computed on this page.
          </p>
        </>
      }
    />
  );
}

function CongruenceSketch() {
  return (
    <Sketch
      title="A congruence you can check"
      lead={
        <>
          A prime puts itself in a denominator when two different kinds of object look alike modulo that prime. The
          classical example is a congruence Ramanujan found in 1916, and it can be checked with nothing but arithmetic.
        </>
      }
      before={
        <p>
          Take two lists of whole numbers. The first comes from multiplying out an infinite product, and it starts 1,
          −24, 252, −1472. The second adds up the eleventh powers of the divisors of n, and it starts 1, 2049, 177148.
          They look unrelated. Pick a modulus and ask how often the two leave the same remainder. The chart answers
          for every modulus up to 1,000, and the squares below show the first 200 entries for the one you pick.
        </p>
      }
      figure={<Congruence />}
      after={
        <>
          <p>
            Small moduli such as 2 and 3 agree often, and most others only now and then. At 691 the two lists agree
            every single time. The reason it is 691 is that this prime appears in a special value of the zeta
            function: ζ(12) = 691π¹² / 638,512,875.
          </p>
          <p>
            A prime like 691 is called a congruence number: modulo 691 the two lists look identical, and the prime appears in a zeta value. The proof has to bound primes of this kind, because whenever another object matches its own modulo a prime, that prime can enter the determinant’s denominator. Those bounds come from the heaviest machinery in the proof: Euler systems,
            and the method Taylor and Wiles introduced for Fermat’s Last Theorem.
          </p>
        </>
      }
      notes={
        <>
          <p>
            The first list is Ramanujan’s τ(n), the coefficients of q∏(1 − qᵏ)²⁴. The second is σ₁₁(n). Both are
            computed exactly in this page for n up to 200.
          </p>
          <p>
            That the proof’s denominators are congruence numbers, bounded by Euler systems and by relations of the
            kind Taylor and Wiles introduced, is from section 14 of {OUTLINE}. This sketch shows the kind of object,
            not the proof’s own.
          </p>
        </>
      }
    />
  );
}

function CoverSketch() {
  return (
    <Sketch
      title="Filling a space with a few copies"
      lead={
        <>
          The second of the proof’s three theorems says there are enough short arrows to fill almost the whole space.
          It is the largest single folder of the new argument, and its last step is a counting idea simple enough to
          try by hand.
        </>
      }
      before={
        <p>
          The proof has one family of short arrows that spans only a small part of the space, and it makes more by
          moving that family around. Each moved copy covers some new directions and some that are already covered.
          Here the space has 400 dimensions, drawn as squares, and each copy covers a random handful of them. The
          chart tracks the share still missing, on a scale where a straight line means the same fraction is lost at
          every step.
        </p>
      }
      figure={<Cover />}
      after={
        <>
          <p>
            The first copies are almost all gain. Later ones mostly land on ground already covered, so the missing
            share falls by a steady fraction per copy and never by a steady amount. Reaching a tiny missing share
            therefore costs a number of copies that grows with the logarithm of how tiny it is. The proof needs all
            but a share of 4/b² of the space, and it pays about log b times the bare minimum to get there.
          </p>
          <p>
            What this toy takes for granted is that the copies scatter. In the proof they are not random: they are
            translates of one family, and showing that they overlap no worse than this on average is the hard part.
            The dashed line is the rate the proof can guarantee from that estimate, two fifths of what even scattering
            gives.
          </p>
        </>
      }
      notes={
        <p>
          A toy of step 4 in section 13 of {OUTLINE}: copies chosen one at a time, each multiplying the missing share
          by at most 1 − 2s/5D for copies of size s in a space of dimension D. The estimate behind it, a second
          moment of the translates, is step 1 of that section and is not modelled. The squares are filled by a fixed
          pseudo-random sequence, so the picture is the same on every visit.
        </p>
      }
    />
  );
}

function BehrendSketch() {
  return (
    <Sketch
      title="No three in a row"
      lead={
        <>
          The proof’s reference list holds a surprise: a 1946 paper on sets of whole numbers in which no three are
          evenly spaced. It has nothing to do with primes. The proof borrows it to choose a handful of special
          positions that cannot get in each other’s way.
        </>
      }
      before={
        <p>
          The construction is one more circle through grid points. Take the grid points on a circle and pack each one
          into a single whole number, using its two coordinates as digits in a base wide enough that adding two points
          never carries. Three such numbers are evenly spaced only when
          the three points are evenly spaced along a straight line, and a circle never has three points on a line.
          Pick two points, and the figure continues the step to where a third would have to be.
        </p>
      }
      figure={<Behrend />}
      after={
        <>
          <p>
            The third point always lands off the circle, so its number is not in the set. The last row of the readout
            checks every pair at once and finds no evenly spaced three.
          </p>
          <p>
            In the proof, positions are labelled by powers of one number, so moving from a position to its partner at
            a prime is a step of fixed size in the exponent. Choosing the exponents from a set like this one
            guarantees that no special position has two partners that are also special.             One place the proof needs
            this is its argument that the forced primes divide exactly as often as predicted, the fact “Cancelling the
            half we can’t measure” relies on for its cancellation.
          </p>
        </>
      }
      notes={
        <>
          <p>
            This is Behrend’s construction in two dimensions. The proof uses a version in many dimensions that rules
            out more than evenly spaced triples, credited in its source to Shapira (2006).
          </p>
          <p>
            The definition of the proof’s sparse set, and its use in the argument that the predicted rate is attained,
            were read in the Lean source after Gemini Neon pointed to them. Neon also reports a second use, in the
            bounds on denominators, which was not checked for this page. The outline mentions the set in its section
            11: {OUTLINE}.
          </p>
        </>
      }
    />
  );
}

function TurnsSketch() {
  return (
    <Sketch
      title="Why the cost is a square"
      lead={
        <>
          “Cancelling the half we can’t measure” said the chain’s overhead grows with the square of the number of links,
          and that this is what puts the answer at ½. Is there a reason it is exactly a square? The proof’s own source offers one
          foothold: the square is an area.
        </>
      }
      before={
        <p>
          To bound its determinant from below, the proof has to rearrange a chain of m lifts followed by their m
          reverses into single steps it can evaluate. Its guide describes this as moving a path through an m by m grid
          of spaces, one square at a time. Each move swaps “up, then across” for “across, then up” around one square,
          and each swap is a separate exchange that has to be paid for.
        </p>
      }
      figure={<Turns />}
      after={
        <>
          <p>
            The first path hugs two sides of the grid and the last path hugs the other two. Between them lie m²
            squares, and a path that moves one square at a time has to cross every one of them. No ordering of the
            moves does better, because every lift has to pass every reverse lift once.
          </p>
          <p>
            In the proof this grid is the cheap instance of the pattern: each square costs little, and the total sits
            far below the budget. The instance that binds is in the bounds on denominators. There each lift picks up
            one unit of loss for every step of the chain, m of them, and the m lifts have to share a single budget.
            Again every step meets every step, and that count is what caps the chain at about √x links.
          </p>
          <p>
            So the gain from m links grows like a length, and the cost of coupling them grows like an area. Balancing
            a length against an area is what a square root is. Why the coupling cannot be had for less is still
            unexplained to me. The zeros suggest it cannot: they do sit on the line, so no argument of this shape can
            be allowed to do better than ½.
          </p>
        </>
      }
      notes={
        <>
          <p>
            The proof’s guide lists “a monotone path through two grids; the move of a path across one square. The
            first path becomes the last by m² turns.” One grid is drawn here. The question of why the cost is exactly
            m² came from Gemini Neon, in conversation, and so did the answer that the grid is not the instance that
            binds.
          </p>
          <p>
            Three statements in the Lean source were read for this page after Neon traced them: the grid’s total cost
            is bounded by m × m × a small factor; the loss in the denominators is bounded by a multiple of m for each
            lift; and the budget for each lift is the total divided by m. A fourth was read later: that loss is one
            unit for each pair of a lift and a step of the chain, so the cost that binds is itself a count over an m
            by m table. That both squares come from one cause, the coupling of m steps in one space, is Neon’s
            reading and was not checked. See section 14 of {OUTLINE}.
          </p>
        </>
      }
    />
  );
}

function UnfoldSketch() {
  return (
    <Sketch
      title="Folding an endless sum into one cell"
      lead={
        <>
          The first of the proof’s three theorems, that the arrows are short, starts from a sum over infinitely many
          pieces. Its main tool turns that into finite sums, and the move it repeats is one that can be drawn: cut the
          space into cells and stack them.
        </>
      }
      before={
        <p>
          The upper picture is a bump on an endless line, cut at the whole numbers. In the lower picture every piece
          has been slid into the single cell from 0 to 1 and stacked on the others. The stack is a new function that
          lives on one cell and repeats. Nothing is lost in the move: the area under the bump over the whole line is
          the area of the stack over the one cell.
        </p>
      }
      figure={<Unfold />}
      after={
        <>
          <p>
            Read from the bottom up, this is called unfolding: a sum over all the copies, measured on one cell, is the
            original measured everywhere. The proof uses it to turn a quantity on a space with infinitely many cells
            into sums over finitely many, and it has to do so once for each link of the chain.
          </p>
          <p>
            The other half of the tool is the swap the outline calls a seesaw, which is the freedom to add up a table
            by its rows or by its columns. Neither idea is deep alone. What is hard, and not shown here, is doing both
            in a setting where one constant has to work for every variant of the chain at once, so that it can cancel
            later.
          </p>
        </>
      }
      notes={
        <p>
          A one-dimensional picture of unfolding. In the proof the cells belong to a group acting on a much larger
          space, and the sums being unfolded are Poincaré series (sections 11 and 13 of {OUTLINE}). That the hard part
          is one constant serving every variant is Gemini Neon’s reading of the source, and it matches the outline’s
          remark that the seesaw’s constant cancels. The two areas here are computed by different methods, one by
          formula and one by adding up the stack.
        </p>
      }
    />
  );
}

function RemainderSketch() {
  return (
    <Sketch
      title="The curve the proof is about"
      lead={
        <>
          Before any of the machinery, here is what the machinery is for: the running error in a count of forced
          primes, the one quantity the proof bounds from above.
        </>
      }
      before={
        <p>
          Add up the forced primes of the square grid with the proof’s weights, subtract what the total should be by
          then, and call the difference the remainder. It shrinks as you count further, and the whole proof is an
          answer to how fast. The chart multiplies the remainder by a power of y, the point counted up to, and the
          slider sets that power.
        </p>
      }
      figure={<Remainder />}
      after={
        <>
          <p>
            At the power ½ the curve neither dies away nor blows up. It wanders inside a narrow band all the way to ten
            million. Push the power above ½ and it starts to climb off the chart. Pull it below and it sinks to
            nothing. That is what it means for the remainder to shrink like one over the square root of y.
          </p>
          <p>
            The wobble is not noise. On this scale it is close to a single steady wave, and the last two rows of the
            readout compare its measured frequency with the height of the lowest zero of the zeta-like function that
            belongs to this grid. They agree to within about one percent. This is the first part of this explainer
            seen in real data: the primes’ error is a sum of waves, one for each zero, and the lowest zero is the one
            you can see.
          </p>
          <p>
            The proof establishes this for its own grid, and from one side only: the remainder cannot rise faster than
            that rate allows.             “A ceiling with no floor, and one place to hide” explains why a ceiling alone is enough, as does the first
            step of the{" "}
            <a href="?part=proof" className={link}>
              proof guide
            </a>
            . Later, “Two measurements that almost agree” and “One length, measured three ways” meet this same wobble
            from the side; here it is head on.
          </p>
        </>
      }
      notes={
        <p>
          This is the remainder R₁(y) of section 9 of {OUTLINE}, computed for the square grid up to ten million, with
          its constant taken from the outline’s equation A.4. The proof’s own sum uses a different grid and keeps only
          one class of prime powers. A band that holds up to ten million shows what the theorem says. It is not
          evidence for what happens beyond. The frequency is found by fitting one wave to the curve between a thousand and ten
          million. The zero’s height, 6.0209, is the known first zero of the Dirichlet L-function modulo 4 and is not
          computed here.
        </p>
      }
    />
  );
}

function DenominatorSketch() {
  return (
    <Sketch
      title="Where denominators come from"
      lead={
        <>
          The floor of the proof depends on keeping primes out of a denominator, and the primes it worries about are
          ones at which two different things look alike. This sketch shows, with two arrows, why looking alike modulo
          a prime puts that prime in a denominator.
        </>
      }
      before={
        <p>
          Pick an arrow on the grid. The lighter arrow is the same one turned a quarter turn, so the two are
          perpendicular. Now take a grid point and ask for its shadow on the first arrow, the nearest point on that
          arrow’s line. The shadow is usually not a grid point. Its coordinates are fractions.
        </p>
      }
      figure={<Denominator />}
      after={
        <>
          <p>
            The denominator always divides the square of the arrow’s length. When the arrow’s two coordinates share no
            common factor, the primes dividing that square are exactly the primes at which the two perpendicular arrows
            stop being different: modulo such a prime, a multiple of one arrow is the other. With the arrow (1, 2) the number is 5, and 3 × (2, −1) is (6, −3),
            which is (1, 2) again modulo 5.
          </p>
          <p>
            In the proof the first arrow stands for the objects it cares about and the second for ones perpendicular
            to them. Projecting onto the first kind costs a denominator at every prime where one of the second kind
            imitates it. Ramanujan’s 691, in “A congruence you can check”, is such a prime for his two lists. Showing that this cannot happen too often,
            at every prime at once, is the part of the proof that takes its deepest tools and the most lines, and it
            is why an argument this simple to sketch needed so much to finish.
          </p>
        </>
      }
      notes={
        <p>
          An exact toy: every number in the readout is computed from the four sliders. The example with (1, 2) and the
          idea of drawing it are Gemini Neon’s, from a conversation about what these sketches leave out. The outline
          puts the proof’s version in one line of its section 14, “The projection of integral forms onto the lifts
          can have denominators. They are congruence numbers.” See {OUTLINE}.
        </p>
      }
    />
  );
}

function CeilingSketch() {
  return (
    <Sketch
      title="A ceiling with no floor, and one place to hide"
      lead={
        <>
          “The curve the proof is about” drew the remainder, and the rest of this sketchbook is about how the proof
          puts a ceiling on it. First, two things belong right here: why a ceiling alone pins the zeros to the line,
          and the one way a zero could slip past it.
        </>
      }
      before={
        <p>
          The curve starts as the real remainder from “The curve the proof is about”, scaled so that it stays level. Added to
          it is the wave of a zero that should not exist, one to the right of the line, and the slider sets how far to
          the right. The dashed line is the proof’s ceiling.
        </p>
      }
      figure={<Ceiling />}
      after={
        <>
          <p>
            A wave whose crests keep growing has to cross a ceiling sooner or later, however slowly it grows, because
            a wave cannot grow in the downward direction only. That is why the proof needs no floor. Any zero off the
            line would send the remainder through the ceiling, the ceiling holds, and so there is no such zero.
          </p>
          <p>
            The one escape is cancellation. The remainder mixes two families of zeros, and they enter with opposite
            signs, so a zero of the second family at exactly the same spot would cancel the wave and hide the first.
            Switch it on and the curve drops back under the ceiling. The proof closes this hole by choosing its grid
            after the suspect zero has been named. Among the endless supply of grids it could use, those whose second
            family has a zero near any given spot are rare, so it picks one that has none there.
          </p>
          <p>
            Everything in the other sketches lives on one side of this picture. The grids, determinants and
            denominators build the ceiling and never see a wave. This step is the only place where the zeros come in.
          </p>
        </>
      }
      notes={
        <p>
          The level curve is real and the added wave is made up, with its size chosen so that the crossing is visible
          on this chart. The argument is sections 1, 3 and 4 of {OUTLINE}: the one-sided criterion, the opposite signs
          of the two families, and the choice of the grid by an estimate of how rare such zeros are. That the
          machinery never sees an individual zero, and the suggestion to draw this, are Gemini Neon’s.
        </p>
      }
    />
  );
}

function LinesSketch() {
  return (
    <Sketch
      title="Where the proof’s lines are"
      lead={
        <>
          After sixteen sketches it is fair to ask how much of the proof they touch. The shortened proof is public, so
          the question has a measurable answer: count its lines, folder by folder.
        </>
      }
      before={
        <p>
          The proof’s own table of contents sorts its files into the new argument and the known mathematics that had
          to be written out first, because the library it builds on did not have it yet. Each bar is one folder. Click
          a bar in the upper group to see what that part does and which sketch, if any, is about it.
        </p>
      }
      figure={<Lines />}
      after={
        <>
          <p>
            The part that the six steps of the proof guide walk through, the reduction, is 6,153 lines, about 3% of
            the new argument. The fact that “How a grid sorts the primes” tests, that the grid forces certain primes, is
            another 12,391. Everything else goes into the three theorems the reduction rests on: that the arrows are short,
            that there are enough of them, and that they cannot all be short at once.
          </p>
          <p>
            The floor is the largest of the three at 73,841 lines, and it is also what the lower group mostly serves.
            Galois representations, class field theory and the two folders on p-adic methods are there for the
            congruences behind “Where denominators come from” and “A congruence you can check”. So the sketches cover the frame and the kinds of object inside it, and
            the bulk of the proof is still unread by any of them.
          </p>
        </>
      }
      notes={
        <>
          <p>
            Counted from the readable edition of the shortened proof at github.com/lsernau/grh-lean, as it stood on 25
            November 2026. These are lines of text, comments and blank lines included, so they add up to more than the
            proof’s own figure for lines of code.
          </p>
          <p>
            The grouping follows the headings of the proof’s contents file. The statements of the main inequality and
            of the theorem behind the floor were read in the source for this page, and both match {OUTLINE}. That the
            lower group mostly serves the floor is this page’s reading of those headings, not a count of which file
            uses which.
          </p>
        </>
      }
    />
  );
}

export const SKETCHES = [
  { name: "The curve the proof is about", group: "The world of the zeros", view: <RemainderSketch /> },
  { name: "A ceiling with no floor, and one place to hide", group: "The world of the zeros", view: <CeilingSketch /> },
  { name: "How a grid sorts the primes", group: "Sorting primes on a grid", view: <GridSketch /> },
  { name: "Shrinking the rounding error", group: "Sorting primes on a grid", view: <RoundSketch /> },
  { name: "Two measurements that almost agree", group: "Sorting primes on a grid", view: <SliverSketch /> },
  { name: "One length, measured three ways", group: "Sorting primes on a grid", view: <LengthSketch /> },
  { name: "A real determinant, piece by piece", group: "The squeeze", view: <WeighSketch /> },
  { name: "Cancelling the half we can’t measure", group: "The squeeze", view: <CancelSketch /> },
  { name: "No three in a row", group: "The squeeze", view: <BehrendSketch /> },
  { name: "Folding an endless sum into one cell", group: "The squeeze", view: <UnfoldSketch /> },
  { name: "Filling a space with a few copies", group: "The squeeze", view: <CoverSketch /> },
  { name: "A fraction’s size, counted at every prime", group: "The floor and the square-root wall", view: <ProductSketch /> },
  { name: "Where denominators come from", group: "The floor and the square-root wall", view: <DenominatorSketch /> },
  { name: "A congruence you can check", group: "The floor and the square-root wall", view: <CongruenceSketch /> },
  { name: "What a Galois representation remembers", group: "The floor and the square-root wall", view: <CountsSketch /> },
  { name: "Why the cost is a square", group: "The floor and the square-root wall", view: <TurnsSketch /> },
  { name: "Where the proof’s lines are", group: "The map of the proof", view: <LinesSketch /> },
];
