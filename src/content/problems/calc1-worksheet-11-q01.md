---
id: "calc1-worksheet-11-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 11: Integral Tentu"
paper_slug: "calc1-worksheet-11"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-11-q01.py"
source_files:
  - "calc_01/worksheets/worksheet_11_reg.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Recovered on 2026-12-15 from a render crop of page 1. The integrand is an embedded equation image with no text layer. Hosted math-OCR returned the same integrand."
---

## Problem

1. Tentukan hasil dari integral tak tentu untuk fungsi rasional berikut ini menggunakan teknik dekomposisi pecahan parsial.

$\int \frac{x^4 + 1}{x^3 + 9x}\,dx$

## Hint

Divide first because the numerator degree exceeds the denominator degree. Then split the proper remainder by partial fractions.

## Solution

Polynomial division gives $\frac{x^4 + 1}{x^3 + 9x} = x + \frac{-9x^2 + 1}{x^3 + 9x}$. Write the remainder term as $\frac{-9x^2 + 1}{x(x^2 + 9)} = \frac{A}{x} + \frac{Bx + C}{x^2 + 9}$. Clearing denominators gives $-9x^2 + 1 = A(x^2 + 9) + (Bx + C)x$. Matching coefficients gives $A = \frac{1}{9}$, $B = -\frac{82}{9}$, and $C = 0$. Integrate term by term to get $\boxed{\frac{x^2}{2} + \frac{1}{9}\ln|x| - \frac{41}{9}\ln(x^2 + 9) + C}$.
