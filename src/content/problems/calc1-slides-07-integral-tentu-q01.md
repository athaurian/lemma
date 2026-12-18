---
id: "calc1-slides-07-integral-tentu-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q01.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Misalkan $\sum_{i=1}^{100} a_i = 60$ dan $\sum_{i=1}^{100} b_i = 11$, hitunglah $\sum_{i=1}^{100} (2a_i + 3b_i + 4)$.

## Hint

Use linearity of the summation. A constant summand contributes its value multiplied by the number of terms, which is 100 here.

## Solution

By linearity of summation,

$$\sum_{i=1}^{100} (2a_i + 3b_i + 4) = 2\sum_{i=1}^{100} a_i + 3\sum_{i=1}^{100} b_i + \sum_{i=1}^{100} 4.$$

The last sum has 100 terms equal to 4, so it equals $100 \cdot 4 = 400$. Substituting the given values,

$$2(60) + 3(11) + 400 = 120 + 33 + 400 = \boxed{553}.$$
