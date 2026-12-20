---
id: "calc2-ik22-cp-01-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = x\sin^{2}(2x)$$

## Hint

Product rule first, then the chain rule on $\sin^{2}(2x)$.

## Solution

By the product rule,

$$f'(x) = 1\cdot\sin^{2}(2x) + x\cdot\frac{d}{dx}\left[\sin^{2}(2x)\right].$$

The chain rule gives $\frac{d}{dx}[\sin^{2}(2x)] = 2\sin(2x)\cos(2x)\cdot 2 = 4\sin(2x)\cos(2x)$. Hence

$$f'(x) = \sin^{2}(2x) + 4x\sin(2x)\cos(2x) = \sin^{2}(2x) + 2x\sin(4x),$$

using $2\sin(2x)\cos(2x) = \sin(4x)$.
