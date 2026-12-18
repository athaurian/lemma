---
id: "calc1-slides-07-integral-tentu-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 3
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q03.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "As printed the index is i while the summand uses j. The slide's own solution sums over j and expands (j+2)(j-5), which does not match the printed summand; this entry solves the statement literally."
---

## Problem

Cari suatu rumus untuk $\sum_{i=1}^{100} (j+1)(j-5)$.

## Hint

The summand contains $j$ but not the summation index $i$, so for the sum it is a constant.

## Solution

Since $(j+1)(j-5)$ does not depend on $i$,

$$\sum_{i=1}^{100} (j+1)(j-5) = (j+1)(j-5)\sum_{i=1}^{100} 1 = 100(j+1)(j-5).$$

Expanding the product, this is $\boxed{100j^2 - 400j - 500}$.
