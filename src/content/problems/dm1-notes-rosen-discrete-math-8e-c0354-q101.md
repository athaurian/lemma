---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q101"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 16
question_label: "16*"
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

Prove that the first player has a winning strategy for the game of Chomp, introduced in Example 12 in Section 1.8, if the initial board is two squares wide, that is, a $2 \times n$ board. [Hint: Use strong induction. The first move of the first player should be to chomp the cookie in the bottom row at the far right.]

## Hint

Strategy stealing again: a first move that removes only one cookie followed by adopting the opponent's supposed winning strategy gives the first player a win. Alternatively induct on $n$ with the hint's first move.

## Solution

**Claim.** On a $2 \times n$ board with $n \ge 2$ the first player has a winning strategy.

**Proof.** Chomp is finite and has no draws, so one of the players has a winning strategy. Suppose the second player had a winning strategy $S$. The first player chomps a single corner cookie, say the one in the top-right corner, which removes only that cookie, leaving a sub-board $B$. The first player then follows $S$ as if they were the second player. This is legitimate because a winning strategy for a position also wins from any sub-position, and if $S$ ever calls for the removed cookie the first player makes any other legal move, which only shrinks the position further. This contradicts that $S$ is a winning strategy for the second player, so the first player has a winning strategy.

The hint suggests an explicit induction on $n$: one can check the $P$-positions of the two-row game (positions from which the player to move loses) and respond to the second player's move so as to restore such a position. The strategy-stealing argument above already proves the claim without the case analysis.
