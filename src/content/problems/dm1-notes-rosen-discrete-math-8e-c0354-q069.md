---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q069"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 69
question_label: "69"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q069.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $G(1)$, $G(2)$, $G(3)$, and $G(4)$.

## Hint

Try the small cases directly: everyone must end up knowing all scandals, and a call can at most merge two knowledge sets.

## Solution

$G(n)$ is the minimum number of calls for all $n$ people to learn all $n$ scandals.

- $G(1) = 0$: one person already knows everything.
- $G(2) = 1$: the two people exchange their scandals in one call.
- $G(3) = 3$: calls $A$-$B$, $A$-$C$, $B$-$C$ work, and two calls cannot do it (after two calls at most three knowledge sets can be merged, but the third person still lacks something).
- $G(4) = 4$: calls $A$-$B$, $C$-$D$, $A$-$C$, $B$-$D$ work, and three calls cannot (see the lower bound argument of Exercise 71 for $2n-4$).

So $G(1) = \boxed{0}$, $G(2) = \boxed{1}$, $G(3) = \boxed{3}$, $G(4) = \boxed{4}$. A verification script confirms these values by exhaustive search.
