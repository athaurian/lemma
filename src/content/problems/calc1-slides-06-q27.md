---
id: "calc1-slides-06-q27"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 27
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q27.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide writes the coefficient comparison as -3A+B=-1, but from 3x-1=(A+B)x+(-3A+2B) it should read -3A+2B=-1. The values A=7/5 and B=8/5 are correct."
---

## Problem

Dekomposisikan $\dfrac{3x-1}{x^2-x-6}$ dan carilah integral tak tentunya.

## Hint

Factor the denominator as $(x+2)(x-3)$ and write the integrand as $\dfrac{A}{x+2}+\dfrac{B}{x-3}$.

## Solution

Since $x^2-x-6 = (x+2)(x-3)$, set

$$\frac{3x-1}{x^2-x-6} = \frac{A}{x+2}+\frac{B}{x-3}.$$

Multiplying by the denominator,

$$3x-1 = A(x-3)+B(x+2) = (A+B)x+(-3A+2B).$$

Comparing coefficients, $A+B = 3$ and $-3A+2B = -1$, which solve to $A = \dfrac{7}{5}$ and $B = \dfrac{8}{5}$. $$\frac{3x-1}{x^2-x-6} = \frac{7}{5}\cdot\frac{1}{x+2}+\frac{8}{5}\cdot\frac{1}{x-3},$$

and

$$\int\frac{3x-1}{x^2-x-6}\,dx = \boxed{\frac{7}{5}\ln|x+2|+\frac{8}{5}\ln|x-3|+C}.$$
