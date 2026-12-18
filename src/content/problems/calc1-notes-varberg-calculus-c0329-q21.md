---
id: "calc1-notes-varberg-calculus-c0329-q21"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 31
question_label: "6.1 Exercise 31"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q21.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the region $R$ bounded by $y = x + 6$, $y = x^3$, and $2y + x = 0$. Then find its area. Hint: Divide $R$ into two pieces.

## Hint

Find the three pairwise intersections ($x = -4$, $0$, $2$) and integrate the top curve minus the bottom curve on each piece.

## Solution

The lines meet the cubic at:
- $x^3 = x + 6 \Rightarrow x^3 - x - 6 = 0 \Rightarrow x = 2$ (the quadratic factor has no real root),
- $x^3 = -\frac{x}{2} \Rightarrow x\left(x^2 + \frac12\right) = 0 \Rightarrow x = 0$,
- $x + 6 = -\frac{x}{2} \Rightarrow x = -4$.

On $[-4,0]$ the top curve is $y = x + 6$ and the bottom is $y = -x/2$; on $[0,2]$ the top is $y = x+6$ and the bottom is $y = x^3$. Hence
$$
A = \int_{-4}^{0}\left(\frac{3x}{2} + 6\right)dx + \int_0^2 (x + 6 - x^3)\,dx
= 12 + 10 = \boxed{22}.
$$
The region spans $6$ horizontally and about $8$ vertically at $x=2$, so an area of $22$ is plausible.
