---
id: "calc1-notes-varberg-calculus-c0329-q83"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 15
question_label: "6.3 Exercise 15"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q83.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the region $R$ bounded by $y = 1/x^3$, $x = 1$, $x = 3$, and $y = 0$. Set up (but do not evaluate) integrals for each of the following.

(a) Area of $R$

(b) Volume of the solid obtained when $R$ is revolved about the $y$-axis

(c) Volume of the solid obtained when $R$ is revolved about $y = -1$

(d) Volume of the solid obtained when $R$ is revolved about $x = 4$

## Hint

Every slice runs vertically from $y=0$ to $y=1/x^3$ on $[1,3]$; choose shells or washers according to the axis.

## Solution

On $[1,3]$ the region is $0 \le y \le 1/x^3$.

(a) Area:
$$A = \boxed{\int_1^3 \frac{dx}{x^3}}.$$

(b) About the $y$-axis (shells, radius $x$):
$$V = 2\pi\int_1^3 x\cdot\frac{1}{x^3}\,dx = \boxed{2\pi\int_1^3 \frac{dx}{x^2}}.$$

(c) About $y = -1$ (washers, outer radius $\frac{1}{x^3} + 1$, inner radius $1$):
$$V = \boxed{\pi\int_1^3\left[\left(\frac{1}{x^3} + 1\right)^2 - 1\right]dx}.$$

(d) About $x = 4$ (shells, radius $4 - x$):
$$V = \boxed{2\pi\int_1^3 (4 - x)\cdot\frac{1}{x^3}\,dx}.$$
