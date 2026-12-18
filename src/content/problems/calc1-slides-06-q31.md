---
id: "calc1-slides-06-q31"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 31
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q31.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 50)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \frac{6x^2-15x+22}{(x+3)\left(x^2+2\right)^2}\,dx$$

## Hint

For the repeated quadratic factor use $\dfrac{A}{x+3}+\dfrac{Bx+C}{x^2+2}+\dfrac{Dx+E}{\left(x^2+2\right)^2}$.

## Solution

Set

$$\frac{6x^2-15x+22}{(x+3)\left(x^2+2\right)^2} = \frac{A}{x+3}+\frac{Bx+C}{x^2+2}+\frac{Dx+E}{\left(x^2+2\right)^2}.$$

Clearing denominators and matching coefficients yields $A = 1$, $B = -1$, $C = 3$, $D = -5$, $E = 0$. Then

$$\int\frac{6x^2-15x+22}{(x+3)\left(x^2+2\right)^2}\,dx = \int\frac{dx}{x+3}-\int\frac{x-3}{x^2+2}\,dx-5\int\frac{x}{\left(x^2+2\right)^2}\,dx.$$

The three pieces are

$$\int\frac{dx}{x+3} = \ln|x+3|, \qquad \int\frac{x-3}{x^2+2}\,dx = \frac{1}{2}\ln\left(x^2+2\right)-\frac{3}{\sqrt{2}}\tan^{-1}\frac{x}{\sqrt{2}}, \qquad -5\int\frac{x}{\left(x^2+2\right)^2}\,dx = \frac{5}{2\left(x^2+2\right)}.$$

Combining them,

$$\boxed{\ln|x+3|-\frac{1}{2}\ln\left(x^2+2\right)+\frac{3}{\sqrt{2}}\tan^{-1}\frac{x}{\sqrt{2}}+\frac{5}{2\left(x^2+2\right)}+C}.$$
