---
id: "calc2-ik22-cp-01-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \tan(x)\sec(x)$$

## Hint

Product rule with $(\tan x)' = \sec^{2}x$ and $(\sec x)' = \sec x\tan x$.

## Solution

By the product rule,

$$f'(x) = \sec^{2}(x)\sec(x) + \tan(x)\sec(x)\tan(x) = \sec^{3}(x) + \sec(x)\tan^{2}(x).$$

Factoring,

$$f'(x) = \sec(x)\left(\sec^{2}(x)+\tan^{2}(x)\right) = \sec(x)\left(2\tan^{2}(x)+1\right),$$

using $\sec^{2}(x) = \tan^{2}(x)+1$.
