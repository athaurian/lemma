---
id: "calc2-ik22-cp-06a-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah nilai $g(1,2,3)$, dan domain dari fungsi

$$g(x,y,z) = x^{3}y^{2}z\sqrt{10-x-y-z}$$

## Hint

Substitute the point into the formula, and require the radicand to be non-negative for the domain.

## Solution

Evaluate at $(1,2,3)$:

$$g(1,2,3) = 1^{3}\cdot 2^{2}\cdot 3\cdot\sqrt{10-1-2-3} = 12\sqrt{4} = 24.$$

**Domain.** The radicand must be non-negative:

$$10-x-y-z \ge 0 \iff x+y+z \le 10.$$

So the domain is $\{(x,y,z) : x+y+z \le 10\}$.
