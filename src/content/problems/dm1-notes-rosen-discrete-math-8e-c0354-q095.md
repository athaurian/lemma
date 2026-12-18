---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q095"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 10
question_label: "10"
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

Assume that a chocolate bar consists of $n$ squares arranged in a rectangular pattern. The entire bar, or any smaller rectangular piece of the bar, can be broken along a vertical or a horizontal line separating the squares. Assuming that only one piece can be broken at a time, determine how many breaks you must successively make to break the bar into $n$ separate squares. Use strong induction to prove your answer.

## Hint

The answer is $n-1$ breaks: each break increases the number of pieces by exactly one. In the strong inductive step, the first break produces pieces of $r$ and $n-r$ squares.

## Solution

**Answer.** Exactly $n-1$ breaks are needed.

**Upper bound.** Repeatedly break any piece with more than one square. Each break turns one piece into two, so after $n-1$ breaks there are $n$ pieces, and since the total number of squares is $n$, every piece is a single square.

**Lower bound by strong induction.** Let $P(n)$ be the statement that breaking a bar of $n$ squares into single squares requires at least $n-1$ breaks.

*Basis step ($n = 1$).* No break is needed and $0 = n-1$.

*Inductive step.* Assume $P(j)$ for all $1 \le j \le k$. Consider a bar of $k+1 > 1$ squares. The first break splits it into two rectangular pieces with $r$ and $k+1-r$ squares, where $1 \le r \le k$. Each piece has fewer than $k+1$ squares, so by the inductive hypothesis the first piece needs at least $r-1$ further breaks and the second at least $k-r$ further breaks. Altogether at least
$$1 + (r-1) + (k-r) = k = (k+1) - 1$$
breaks are required.

**Conclusion.** By strong induction every strategy needs at least $n-1$ breaks, and $n-1$ suffice, so the answer is exactly $\boxed{n-1}$.
