---
id: "calc1-slides-05-integral-tak-tentu-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 7
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q07.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int \left(u^{3/2} - 3u + 14\right) du$$

## Hint

Integrate term by term with the power rule, $\int u^r\,du = \dfrac{u^{r+1}}{r+1} + C$. The term $u^{3/2}$ requires $u \ge 0$.

## Solution

On $u \ge 0$,

$$\int \left(u^{3/2} - 3u + 14\right) du = \frac{u^{5/2}}{5/2} - 3\cdot\frac{u^2}{2} + 14u + C = \boxed{\frac{2}{5}u^{5/2} - \frac{3}{2}u^2 + 14u + C}.$$
