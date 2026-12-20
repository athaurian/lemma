---
id: "calc2-ik22-cp-01-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{2}{5x^{2}-1}$$

## Hint

Rewrite the fraction as a negative power and apply the chain rule with inner function $5x^2-1$.

## Solution

Write the function as a power:

$$f(x) = 2(5x^{2}-1)^{-1}.$$

Then by the chain rule,

$$f'(x) = 2\cdot(-1)(5x^{2}-1)^{-2}\cdot(10x) = -\frac{20x}{(5x^{2}-1)^{2}}.$$
