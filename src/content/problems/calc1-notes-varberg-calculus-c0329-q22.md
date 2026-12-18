---
id: "calc1-notes-varberg-calculus-c0329-q22"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 32
question_label: "6.1 Exercise 32"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q22.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the triangle with vertices at $(-1,4)$, $(2,-2)$, and $(5,1)$ by integration.

## Hint

Find the three side lines, then integrate upper minus lower on $[-1,2]$ and on $[2,5]$ (split at the vertex $x = 2$).

## Solution

The side lines are:
- through $(-1,4)$ and $(2,-2)$: slope $-2$, $y = -2x + 2$;
- through $(2,-2)$ and $(5,1)$: slope $1$, $y = x - 4$;
- through $(-1,4)$ and $(5,1)$: slope $-\frac12$, $y = -\frac{x}{2} + \frac72$.

The top side is $y = -\frac{x}{2} + \frac72$ throughout. Splitting at $x = 2$:
$$
A = \int_{-1}^{2}\left(-\frac{x}{2} + \frac72 + 2x - 2\right)dx
+ \int_{2}^{5}\left(-\frac{x}{2} + \frac72 - x + 4\right)dx
= \frac{27}{4} + \frac{27}{4} = \boxed{\frac{27}{2}}.
$$
This agrees with the shoelace formula, $\frac12|27| = \frac{27}{2}$.
