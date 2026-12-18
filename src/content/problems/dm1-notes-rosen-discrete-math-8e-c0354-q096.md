---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q096"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider this variation of the game of Nim. The game begins with $n$ matches. Two players take turns removing matches, one, two, or three at a time. The player removing the last match loses. Use strong induction to show that if each player plays the best strategy possible, the first player wins if $n = 4j$, $4j+2$, or $4j+3$ for some nonnegative integer $j$ and the second player wins in the remaining case when $n = 4j+1$ for some nonnegative integer $j$.

## Hint

Prove by strong induction that the position with $n$ matches is losing for the player about to move exactly when $n \equiv 1 \pmod 4$: from $4j+1$ every move leaves $4j'$, $4j'+2$ or $4j'+3$, and from the others one can move to $4j+1$.

## Solution

Let $L(n)$ mean that the player about to move from $n$ matches loses under best play. Show $L(n) \iff n \equiv 1 \pmod 4$.

**Basis step ($n = 1$).** The player must take the last match and loses, and $1 = 4 \cdot 0 + 1$.

**Inductive step.** Assume the claim for all $1 \le j \le k$ and consider $n = k+1$.

If $n \equiv 1 \pmod 4$: any legal move takes $t \in \{1,2,3\}$ matches, leaving $n - t \equiv 0, 3, 2 \pmod 4$ respectively, each of the form $4j$, $4j+3$, or $4j+2$ (with fewer matches). By the inductive hypothesis those positions are winning for the player to move, that is, winning for the opponent. So every move loses and $L(n)$ holds.

If $n \equiv 0, 2, 3 \pmod 4$: the player can take $3, 1, 2$ matches respectively, leaving a number $\equiv 1 \pmod 4$ and smaller (for $n = 2$: take 1 match leaving 1; for $n = 3$: take 2 leaving 1; for $n = 4$: take 3 leaving 1; all leaves are at least 1). By the inductive hypothesis that position is losing for the opponent, so the player wins.

**Conclusion.** By strong induction, the player to move loses exactly when $n \equiv 1 \pmod 4$. Hence the first player wins for $n = 4j$, $4j+2$, $4j+3$ and the second player wins for $n = 4j+1$.
