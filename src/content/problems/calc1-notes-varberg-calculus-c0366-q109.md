---
id: "calc1-notes-varberg-calculus-c0366-q109"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 7
question_label: "6.8 Sample Test 7"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q109.py"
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

Use Pappus's Theorem and Problems 1 and 6 to find the volumes of the solids $S_1$, $S_2$, $S_3$, and $S_4$, above.

Problems 1-7 refer to the plane region $R$ bounded by the curve $y = x-x^2$ and the $x$-axis (Figure 1).

## Hint

Pappus: $V = 2\pi d A$, where $d$ is the distance from the centroid to the axis and $A = 1/6$.

## Solution

The centroid is $(1/2, 1/10)$ and $A = 1/6$, so $2\pi A = \pi/3$.

- $S_1$ (about the $x$-axis): $d = 1/10$, $V_1 = 2\pi\cdot\frac{1}{10}\cdot\frac{1}{6} = \boxed{\frac{\pi}{30}}$.
- $S_2$ (about the $y$-axis): $d = 1/2$, $V_2 = 2\pi\cdot\frac{1}{2}\cdot\frac{1}{6} = \boxed{\frac{\pi}{6}}$.
- $S_3$ (about $y=-2$): $d = \frac{1}{10}+2 = \frac{21}{10}$, $V_3 = 2\pi\cdot\frac{21}{10}\cdot\frac{1}{6} = \boxed{\frac{7\pi}{10}}$.
- $S_4$ (about $x=3$): $d = 3-\frac{1}{2} = \frac{5}{2}$, $V_4 = 2\pi\cdot\frac{5}{2}\cdot\frac{1}{6} = \boxed{\frac{5\pi}{6}}$.

These agree with Problems 2-5.
