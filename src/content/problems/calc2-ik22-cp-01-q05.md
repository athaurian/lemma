---
id: "calc2-ik22-cp-01-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \sin^{3}(\cos(x))$$

## Hint

Apply the chain rule twice: the outer cube first, then the inner $\cos(x)$.

## Solution

Differentiate the outer power,

$$f'(x) = 3\sin^{2}(\cos(x))\cdot\frac{d}{dx}[\sin(\cos(x))],$$

then the inner sine,

$$= 3\sin^{2}(\cos(x))\cdot\cos(\cos(x))\cdot(-\sin(x)).$$

Therefore

$$f'(x) = -3\sin(x)\sin^{2}(\cos(x))\cos(\cos(x)).$$
