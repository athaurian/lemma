---
id: "calc1-notes-varberg-calculus-c0318-q107"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q107.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

26. Sketch the region under the curve $y=16-x^2$ between $x=0$ and $x=3$, showing the inscribed polygon corresponding to a regular partition of $[0,3]$ into $n$ subintervals. Find a formula for the area of this polygon and then find the area under the curve by taking a limit.

## Hint

The curve is decreasing on $[0,3]$, so the inscribed step polygon uses the right endpoint of each subinterval.

## Solution

With $\Delta x = 3/n$ and right endpoints $x_i = 3i/n$,

$$A_n = \sum_{i=1}^n\left(16-\frac{9i^2}{n^2}\right)\frac3n = 48-\frac{27}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = 48-\frac92\left(1+\frac1n\right)\left(2+\frac1n\right).$$

Hence $\lim_{n\to\infty}A_n = 48-9 = \boxed{39}$, which equals $\int_0^3(16-x^2)dx = 39$.
