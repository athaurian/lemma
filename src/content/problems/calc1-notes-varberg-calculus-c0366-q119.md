---
id: "calc1-notes-varberg-calculus-c0366-q119"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 17
question_label: "6.8 Sample Test 17"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q119.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A solid with the semicircular base bounded by $y = \sqrt{9-x^2}$ and $y = 0$ has cross sections perpendicular to the $x$-axis that are squares. Find the volume of this solid.

## Hint

At $x$ the base chord has length $\sqrt{9-x^2}$, which is the side of the square cross section.

## Solution

At position $x \in [-3,3]$ the cross section of the base perpendicular to the $x$-axis is the segment from $y = 0$ to $y = \sqrt{9-x^2}$, of length $\sqrt{9-x^2}$. The square on it has area $9-x^2$, so
$$V = \int_{-3}^{3}(9-x^2)\,dx = \left[9x-\frac{x^3}{3}\right]_{-3}^{3} = \boxed{36}.$$
