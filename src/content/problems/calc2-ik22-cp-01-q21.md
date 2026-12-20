---
id: "calc2-ik22-cp-01-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 21
question_label: "21"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q21.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Turunan ketiga dari fungsi $f(x) = (3-5x)^{5}$

## Hint

Differentiate three times, applying the chain rule (inner derivative $-5$) at each step.

## Solution

First derivative:

$$f'(x) = 5(3-5x)^{4}\cdot(-5) = -25(3-5x)^{4}.$$

Second derivative:

$$f''(x) = -25\cdot 4(3-5x)^{3}\cdot(-5) = 500(3-5x)^{3}.$$

Third derivative:

$$f'''(x) = 500\cdot 3(3-5x)^{2}\cdot(-5) = -7500(3-5x)^{2}.$$
