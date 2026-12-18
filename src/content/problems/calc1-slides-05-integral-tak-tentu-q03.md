---
id: "calc1-slides-05-integral-tak-tentu-q03"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 3
question_label: "Contoh Aturan Pangkat"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q03.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah anti turunan umum dari $f(x) = x^{4/3}$.

## Hint

Apply the power rule for indefinite integrals, $\int x^r\,dx = \dfrac{x^{r+1}}{r+1} + C$ for $r \ne -1$, with $r = \dfrac{4}{3}$.

## Solution

With $r = \dfrac{4}{3} \ne -1$,

$$\int x^{4/3}\,dx = \frac{x^{7/3}}{7/3} + C = \boxed{\frac{3}{7}x^{7/3} + C}.$$

Differentiating the answer returns the integrand: $\dfrac{d}{dx}\left(\dfrac{3}{7}x^{7/3}\right) = \dfrac{3}{7}\cdot\dfrac{7}{3}x^{4/3} = x^{4/3}$.
