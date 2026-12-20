---
id: "calc2-ik22-cp-06a-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah nilai $F(3,1)$, domain, dan range dari fungsi

$$F(x,y) = 1 + \sqrt{4-y^{2}}$$

## Hint

The square root requires a non-negative radicand, and it never exceeds the square root of the maximum radicand.

## Solution

Evaluate at $(3,1)$:

$$F(3,1) = 1 + \sqrt{4-1^{2}} = 1+\sqrt{3}.$$

**Domain.** The radicand must be non-negative:

$$4-y^{2} \ge 0 \iff (2-y)(2+y) \ge 0 \iff -2 \le y \le 2.$$

The variable $x$ is unrestricted, so the domain is $\{(x,y) : -2 \le y \le 2\}$.

**Range.** For $y \in [-2,2]$, the term $\sqrt{4-y^{2}}$ runs over $[0,2]$, so $F$ runs over $[1,3]$.
