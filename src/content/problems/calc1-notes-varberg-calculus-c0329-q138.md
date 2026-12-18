---
id: "calc1-notes-varberg-calculus-c0329-q138"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 6
question_label: "6.5 Exercise 6"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q138.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For a certain type of nonlinear spring, the force required to keep the spring stretched a distance $s$ is given by the formula $F = ks^{4/3}$. If the force required to keep it stretched $8$ inches is $2$ pounds, how much work is done in stretching this spring $27$ inches?

## Hint

$2 = k\cdot 8^{4/3}$ gives $k = 1/8$; integrate $ks^{4/3}$ from $0$ to $27$.

## Solution

$8^{4/3} = 16$, so $k = 2/16 = \frac18$ lb/in$^{4/3}$. Then
$$
W = \int_0^{27}\frac18 s^{4/3}\,ds
= \frac18\cdot\frac37\left[s^{7/3}\right]_0^{27}
= \frac{3}{56}\cdot 3^7 = \boxed{\frac{6561}{56}} \approx 117.2 \text{ in-lb}.
$$
