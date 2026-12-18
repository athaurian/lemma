---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q070"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 70
question_label: "70"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to prove that $G(n) \le 2n - 4$ for $n \ge 4$. [Hint: In the inductive step, have a new person call a particular person at the start and at the end.]

## Hint

Basis $n = 4$: four calls suffice. For the step, a new person calls person $A$ once before and once after a $k$-person gossip, so $A$ carries the newcomer's scandal into the gossip and brings everything back.

## Solution

Let $P(n)$ be the statement $G(n) \le 2n-4$.

**Basis step ($n = 4$).** The calls $A$-$B$, $C$-$D$, $A$-$C$, $B$-$D$ make everyone know all four scandals, so $G(4) \le 4 = 2 \cdot 4 - 4$.

**Inductive step.** Assume $P(k)$: $k$ people can gossip in $2k-4$ calls. For $k+1$ people, let $p$ be the new person and $A$ one of the $k$ others. First $p$ calls $A$ (one call), so $A$ now knows $p$'s scandal. Then the $k$ people gossip in $2k-4$ calls, by the inductive hypothesis, so everyone among them learns $p$'s scandal too. Finally $p$ calls $A$ again (one call), and $A$ now knows all $k+1$ scandals, so $p$ learns them all. The total is $2 + (2k-4) = 2(k+1)-4$, proving $P(k+1)$.

**Conclusion.** By mathematical induction, $G(n) \le 2n-4$ for every $n \ge 4$.
