---
id: "calc2-ik22-cp-04b-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04B - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (14-16 Maret 2023) as 2022/2023 Even."
---

## Problem

Rotasi sumbu untuk menghilangkan suku-xy dalam persamaan berikut dan tuliskan persamaannya dalam bentuk yang standar.

7. $5x^{2} - 6xy + 5y^{2} - 12 = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. Then complete the square in $u$ and $v$.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = 0$$

$$\cos 2\theta = 0, \qquad \sin 2\theta = 1$$

$$\cos\theta = \frac{\sqrt{2}}{2}, \qquad \sin\theta = \frac{\sqrt{2}}{2}$$

$$x = \frac{\sqrt{2}}{2}u - \frac{\sqrt{2}}{2}v, \qquad y = \frac{\sqrt{2}}{2}u + \frac{\sqrt{2}}{2}v$$

Substituting into the equation gives

$$2u^{2} + 8v^{2} - 12 = 0$$

Writing the equation in standard form:

$$\frac{u^{2}}{6} + \frac{v^{2}}{\frac{3}{2}} = 1$$

In the rotated coordinates this is an ellipse centered at $\left(0, 0\right)$, with semi-major axis $\sqrt{6}$ along the $u$-direction and semi-minor axis $\frac{\sqrt{6}}{2}$ along the $v$-direction.
