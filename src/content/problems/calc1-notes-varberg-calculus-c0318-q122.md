---
id: "calc1-notes-varberg-calculus-c0318-q122"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q122.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 326)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

41. Without doing any calculations, rank from smallest to largest the approximations of $\int_1^6\frac1x\,dx$ for the following methods: left Riemann sum, midpoint Riemann sum, Trapezoidal rule.

## Hint

$1/x$ is decreasing and concave up on $[1,6]$.

## Solution

On $[1,6]$, $f(x)=1/x$ is decreasing and convex ($f''=2/x^3>0$). Right endpoints give the smallest values, midpoints the middle ones, and the trapezoid averages left and right. Convexity gives midpoint $\le$ exact $\le$ trapezoid. Hence

$$\boxed{\text{RRS} < \text{MRS} < \text{Trap} < \text{LRS}}.$$
