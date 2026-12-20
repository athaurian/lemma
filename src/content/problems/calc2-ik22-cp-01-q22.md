---
id: "calc2-ik22-cp-01-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 22
question_label: "22"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Turunan keempat dari fungsi $f(x) = e^{-5x} + 8\ln(2x^{4})$

## Hint

Simplify the logarithm first: $8\ln(2x^{4}) = 8\ln(2) + 32\ln(x)$, then differentiate four times.

## Solution

Since $8\ln(2x^{4}) = 8\ln(2) + 32\ln(x)$,

$$f'(x) = -5e^{-5x} + \frac{32}{x},$$

$$f''(x) = 25e^{-5x} - \frac{32}{x^{2}},$$

$$f'''(x) = -125e^{-5x} + \frac{64}{x^{3}},$$

$$f^{(4)}(x) = 625e^{-5x} - \frac{192}{x^{4}}.$$
