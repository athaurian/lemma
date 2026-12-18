---
id: "calc1-slides-05-integral-tak-tentu-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 6
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q06.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int \left(\frac{1}{t^2} + \sqrt{t}\right) dt$$

## Hint

Rewrite the integrand as $t^{-2} + t^{1/2}$ and apply the power rule to each term. The square root requires $t \ge 0$, and the term $\dfrac{1}{t^2}$ requires $t \ne 0$, so work on $t > 0$.

## Solution

On $t > 0$,

$$\int \left(\frac{1}{t^2} + \sqrt{t}\right) dt = \int \left(t^{-2} + t^{1/2}\right) dt = \frac{t^{-1}}{-1} + \frac{t^{3/2}}{3/2} + C = \boxed{-\frac{1}{t} + \frac{2}{3}t^{3/2} + C}.$$
