---
id: "calc1-uas-2025-q01"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 1
question_label: "1"
points: 15
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q01.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 3)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan integral tak tentu berikut dengan teknik integral dekomposisi pecahan parsial.

$$\int \frac{2x^3 + 3x^2 + x + 5}{x^2 - 1}\,dx$$

## Hint

The integrand is improper, so divide the polynomial first, then decompose the remainder over the factors $(x-1)(x+1)$.

## Solution

The numerator has degree 3 and the denominator has degree 2, so start with polynomial long division:

$$\frac{2x^3+3x^2+x+5}{x^2-1} = 2x + 3 + \frac{3x+8}{x^2-1},$$

since $(2x+3)(x^2-1) + (3x+8) = 2x^3+3x^2+x+5$.

Decompose the remainder over $(x-1)(x+1)$:

$$\frac{3x+8}{(x-1)(x+1)} = \frac{A}{x-1} + \frac{B}{x+1},$$

so $A(x+1) + B(x-1) = 3x+8$. Substituting $x = 1$ gives $2A = 11$, hence $A = \frac{11}{2}$. Substituting $x = -1$ gives $-2B = 5$, hence $B = -\frac{5}{2}$.

Therefore

$$\int \frac{2x^3+3x^2+x+5}{x^2-1}\,dx = \int \left(2x+3+\frac{11/2}{x-1}-\frac{5/2}{x+1}\right)dx$$

$$= \boxed{x^2 + 3x + \frac{11}{2}\ln|x-1| - \frac{5}{2}\ln|x+1| + C}.$$
