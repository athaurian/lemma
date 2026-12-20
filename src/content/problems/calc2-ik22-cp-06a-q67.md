---
id: "calc2-ik22-cp-06a-q67"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 67
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q67.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Jelaskan mengapa fungsi berikut differentiable pada titik yang diberikan kemudian cari linearization $L(x,y)$ dari fungsi pada titik tersebut.

$$f(x,y) = 1 + x\ln(xy-5), \quad (2, 3)$$

## Hint

Show the partials are continuous near the point, then evaluate them there.

## Solution

**Differentiability.** At $(2,3)$, $xy-5 = 6-5 = 1 > 0$, and $\ln$ is differentiable on $(0,\infty)$. The function is a sum and product of differentiable functions near $(2,3)$, so it is differentiable there. Its partials

$$f_{x} = \ln(xy-5) + \frac{xy}{xy-5}, \quad f_{y} = \frac{x^{2}}{xy-5}$$

are continuous near the point as well, which confirms differentiability.

**Linearization.** $f(2,3) = 1 + 2\ln 1 = 1$, and

$$f_{x}(2,3) = 0 + \frac{6}{1} = 6, \quad f_{y}(2,3) = \frac{4}{1} = 4.$$

Thus

$$L(x,y) = 1 + 6(x-2) + 4(y-3) = 6x + 4y - 23.$$
