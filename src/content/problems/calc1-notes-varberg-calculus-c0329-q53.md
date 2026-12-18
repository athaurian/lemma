---
id: "calc1-notes-varberg-calculus-c0329-q53"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 26
question_label: "6.2 Exercise 26"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q53.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The base of a solid is the region bounded by $y = 1 - x^2$ and $y = 1 - x^4$. Cross sections of the solid that are perpendicular to the $x$-axis are squares. Find the volume of the solid.

## Hint

The curves meet at $x = 0, \pm 1$; the side of the square is $(1 - x^2) - (1 - x^4) = x^2 - x^4$.

## Solution

Intersections: $1 - x^2 = 1 - x^4 \iff x^2(x^2 - 1) = 0$, so $x = 0, \pm 1$. On $[-1,1]$, $1 - x^2 \ge 1 - x^4$, so the square side is $x^2 - x^4$:
$$
V = \int_{-1}^{1} \left(x^2 - x^4\right)^2 dx = 2\int_0^1 \left(x^4 - 2x^6 + x^8\right)dx
= 2\left(\frac15 - \frac27 + \frac19\right) = \boxed{\frac{16}{315}} \approx 0.0508.
$$
The solid is thin (side at most $\frac14$), so a small volume is expected.
