---
id: "calc1-slides-05-integral-tak-tentu-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 05 Integral Tak Tentu"
paper_slug: "calc1-slides-05-integral-tak-tentu"
question_number: 5
question_label: "Contoh Teorema D"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-05-integral-tak-tentu-q05.py"
source_files:
  - "calc_01/slides/05_integral_tak_tentu.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitunglah:

a) $\int (x^4 + 3x)^{30}(4x^3 + 3)\,dx$

b) $\int \sin^{10} x \cos x\,dx$

## Hint

Both integrals have the form $\int g(x)^r g'(x)\,dx$. In (a) take $g(x) = x^4 + 3x$. In (b) take $g(x) = \sin x$.

## Solution

The generalized power rule (Teorema D) says that for $r \ne -1$,

$$\int g(x)^r g'(x)\,dx = \frac{g(x)^{r+1}}{r+1} + C.$$

**a)** Let $g(x) = x^4 + 3x$. Then $g'(x) = 4x^3 + 3$, and with $r = 30$,

$$\int (x^4 + 3x)^{30}(4x^3 + 3)\,dx = \boxed{\frac{(x^4 + 3x)^{31}}{31} + C}.$$

**b)** Let $g(x) = \sin x$. Then $g'(x) = \cos x$, and with $r = 10$,

$$\int \sin^{10} x \cos x\,dx = \boxed{\frac{\sin^{11} x}{11} + C}.$$
