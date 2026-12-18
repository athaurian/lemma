---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q100"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: example
    label: Example 12
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 369
    excerpt: EXAMPLE 12 Recall the algorithm for scheduling talks discussed in Example 7 of Section 3.1. The input to this algorithm is a group of m proposed talks with preset starting and ending times. The goal is to schedule as many of these lectures as possible in the main lecture hall so that no two talks overlap. Suppose that talk tj begins at time sj and ends at time ej . (No two lectures can proceed in the main lecture hall at the same time, but a lecture in this hall can begin at the same time another one ends.) Without loss of generality, we assume that the talks are listed in order of nondecreasing ending time, so that e1 ≤ e2 ≤ ⋯ ≤ em .
  - kind: section
    label: Section 1.8
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 120
    excerpt: 1.8.2 Exhaustive Proof and Proof by Cases Sometimes we cannot prove a theorem using a single argument that holds for all possible cases. We now introduce a method that can be used to prove a theorem by considering diﬀerent cases separately. This method is based on a rule of inference that we will now introduce. To prove a conditional statement of the form (p1 ∨ p2 ∨ ⋯ ∨ pn ) → q the tautology [(p1 ∨ p2 ∨ ⋯ ∨ pn ) → q] ↔ [(p1 → q) ∧ (p2 → q) ∧ ⋯ ∧ (pn → q)] can be used as a rule of inference.

---

## Problem

Prove that the first player has a winning strategy for the game of Chomp, introduced in Example 12 in Section 1.8, if the initial board is square. [Hint: Use strong induction to show that this strategy works. For the first move, the first player chomps all cookies except those in the left and top edges. On subsequent moves, after the second player has chomped cookies on either the top or left edge, the first player chomps cookies in the same relative positions in the left or top edge, respectively.]

## Hint

Use strategy stealing: if the second player had a winning strategy, the first player could chomp a single corner cookie and then play that strategy, since an extra cookie can never hurt the player to move. Chomp is finite, so someone wins.

## Solution

**Claim.** On any board with at least two cookies the first player has a winning strategy.

**Proof (strategy stealing).** Chomp is a finite game with perfect information and no draws, so either the first or the second player has a winning strategy. Suppose the second player had a winning strategy $S$. The first player begins by chomping the cookie in the top-right corner, a move that removes only that cookie (nothing lies above it or to its right). Call the remaining position $B$.

Now the first player pretends to be the second player and follows $S$ in the position $B$. Two facts make this legitimate:
- $B$ is a sub-position of the original board (some cookies removed), and a strategy that wins from a position also wins from any sub-position: any move legal in the sub-position is legal in the larger one, and the sub-position relation is preserved after both players move.
- If $S$ ever prescribes the already-eaten corner cookie, the first player makes any legal move instead, which only makes the position smaller and hence cannot hurt.

So the first player would win whenever the second player supposedly has a winning strategy, a contradiction. Hence the second player has no winning strategy, and the first player has one. The hint's mirroring strategy is an explicit alternative, but the strategy-stealing argument already settles the square case (and every non-trivial board).
