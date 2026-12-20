---
id: "calc2-ik22-cp-06a-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 19
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan parsial pertama dari fungsi berikut.

$$f(x,y) = \frac{x}{(x+y)^{2}}$$

## Hint

Apply the quotient rule, keeping the denominator's square in mind.

## Solution

By the quotient rule with denominator $(x+y)^{2}$:

$$f_{x} = \frac{(x+y)^{2} - x\cdot 2(x+y)}{(x+y)^{4}} = \frac{(x+y) - 2x}{(x+y)^{3}} = \frac{y-x}{(x+y)^{3}}.$$

For $y$ the numerator $x$ is constant:

$$f_{y} = -\frac{2x}{(x+y)^{3}}.$$
