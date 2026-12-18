---
id: "calc1-notes-varberg-calculus-c0366-q108"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 6
question_label: "6.8 Sample Test 6"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q108.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 1
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 371

---

## Problem

Find the coordinates of the centroid of $R$.

Problems 1-7 refer to the plane region $R$ bounded by the curve $y = x-x^2$ and the $x$-axis (Figure 1).

## Hint

$\bar{x} = \frac{1}{A}\int x f\,dx$ and $\bar{y} = \frac{1}{A}\int \frac{f^2}{2}dx$ with $A = 1/6$.

## Solution

With $A = 1/6$,
$$
\bar{x} = \frac{1}{A}\int_0^1 x(x-x^2)\,dx = 6\cdot\frac{1}{12} = \frac{1}{2}, \qquad
\bar{y} = \frac{1}{A}\int_0^1 \frac{(x-x^2)^2}{2}\,dx = 6\cdot\frac{1}{60} = \frac{1}{10}.
$$
The centroid is $\boxed{(1/2, 1/10)}$; $\bar{x} = 1/2$ by the symmetry of the region.
