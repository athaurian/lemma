---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 0
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: false
---
## Problem

T2. (Calculus required) Use the method of Example 7 to approximate the integral

$$\int_0^1 e^{x^2}\,dx$$

by subdividing the interval of integration into five equal parts and using an interpolating polynomial to approximate the integrand. Compare your answer to that obtained using the numerical integration capability of your technology utility.

## Hint

Interpolate $e^{x^2}$ at $x = 0, 0.2, 0.4, 0.6, 0.8, 1$, then integrate the interpolating polynomial exactly.

## Solution

With $h = 0.2$ the six nodes are $0, 0.2, 0.4, 0.6, 0.8, 1$. The interpolating polynomial of degree 5 through

$$(0, 1), \ (0.2, e^{0.04}), \ (0.4, e^{0.16}), \ (0.6, e^{0.36}), \ (0.8, e^{0.64}), \ (1, e)$$

has the exact integral (the six-point Newton-Cotes formula)

$$\int_0^1 p(x)\,dx = \frac{1}{288}\left(19f_0 + 75f_1 + 50f_2 + 50f_3 + 75f_4 + 19f_5\right),$$

where $f_i = e^{x_i^2}$. Numerically,

$$\int_0^1 p(x)\,dx \approx 1.46280.$$

A numerical integration utility gives

$$\int_0^1 e^{x^2}\,dx \approx 1.46265,$$

so the interpolating-polynomial approximation is accurate to about three decimal places (error $\approx 1.5 \times 10^{-4}$).
