---
id: "calc1-notes-varberg-calculus-c0366-q114"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 12
question_label: "6.8 Sample Test 12"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q114.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q113
has_diagram: false
has_illegible: false
---

## Problem

Find the centroid of $R$ in Problem 11.

## Hint

$A = 32/3$; compute $\bar{x} = \frac{1}{A}\int x(4x-x^2)dx$ and $\bar{y} = \frac{1}{A}\int\frac{(4x)^2-(x^2)^2}{2}dx$.

## Solution

With $A = 32/3$,
$$\bar{x} = \frac{3}{32}\int_0^4 x(4x-x^2)\,dx = \frac{3}{32}\cdot\frac{64}{3} = 2,$$
$$\bar{y} = \frac{3}{32}\int_0^4 \frac{16x^2-x^4}{2}\,dx = \frac{3}{32}\cdot\frac{512}{15} = \frac{32}{5}.$$
The centroid is $\boxed{(2, 32/5)}$.
