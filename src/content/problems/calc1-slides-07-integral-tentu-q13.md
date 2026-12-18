---
id: "calc1-slides-07-integral-tentu-q13"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 13
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q13.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_1^4 \frac{s^4-8}{s^2}\,ds$$

## Hint

Divide each term of the numerator by $s^2$ to obtain powers of $s$ that integrate directly.

## Solution

$$\frac{s^4-8}{s^2} = s^2 - 8s^{-2}.$$

An antiderivative is $\frac{s^3}{3} + \frac{8}{s}$, so by the second Fundamental Theorem of Calculus,

$$\int_1^4 \left(s^2 - 8s^{-2}\right)ds = \left[\frac{s^3}{3} + \frac{8}{s}\right]_1^4 = \left(\frac{64}{3} + 2\right) - \left(\frac{1}{3} + 8\right) = 21 - 6 = \boxed{15}.$$
