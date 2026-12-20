---
id: "calc2-ik22-cp-06a-q68"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 68
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q68.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Jelaskan mengapa fungsi berikut differentiable pada titik yang diberikan kemudian cari linearization $L(x,y)$ dari fungsi pada titik tersebut.

$$f(x,y) = x^{3}y^{4}, \quad (1, 1)$$

## Hint

A polynomial is differentiable everywhere with continuous partials.

## Solution

**Differentiability.** $f$ is a polynomial, so it is differentiable at every point of $\mathbb{R}^{2}$, in particular at $(1,1)$. Its partials $f_{x} = 3x^{2}y^{4}$ and $f_{y} = 4x^{3}y^{3}$ are continuous everywhere.

**Linearization.** $f(1,1) = 1$ and

$$f_{x}(1,1) = 3, \quad f_{y}(1,1) = 4.$$

Thus

$$L(x,y) = 1 + 3(x-1) + 4(y-1) = 3x + 4y - 6.$$
