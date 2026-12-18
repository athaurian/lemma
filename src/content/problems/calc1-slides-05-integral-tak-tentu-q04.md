---
id: "calc1-slides-05-integral-tak-tentu-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 4
question_label: "Contoh Teorema C"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q04.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Menggunakan kelinearan integral, hitunglah $\int (3x^2 + 4x)\,dx$.

## Hint

Split the integral over the sum and pull the constant factors out, then use the power rule on each term.

## Solution

By linearity of the indefinite integral,

$$\int (3x^2 + 4x)\,dx = \int 3x^2\,dx + \int 4x\,dx = 3\int x^2\,dx + 4\int x\,dx.$$

Using $\int x^2\,dx = \dfrac{x^3}{3} + C_1$ and $\int x\,dx = \dfrac{x^2}{2} + C_2$,

$$= 3\left(\frac{x^3}{3} + C_1\right) + 4\left(\frac{x^2}{2} + C_2\right) = x^3 + 2x^2 + 3C_1 + 4C_2.$$

The constants combine into one arbitrary constant $C$:

$$\int (3x^2 + 4x)\,dx = \boxed{x^3 + 2x^2 + C}.$$
