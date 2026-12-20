---
id: "calc2-ik22-cp-04b-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q26.py"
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

6. $2x^{2} - 3xy - 2y^{2} + 10 = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. Then complete the square in $u$ and $v$.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = -\frac{4}{3}$$

$$\cos 2\theta = - \frac{4}{5}, \qquad \sin 2\theta = \frac{3}{5}$$

$$\cos\theta = \frac{\sqrt{10}}{10}, \qquad \sin\theta = \frac{3 \sqrt{10}}{10}$$

$$x = \frac{\sqrt{10}}{10}u - \frac{3 \sqrt{10}}{10}v, \qquad y = \frac{3 \sqrt{10}}{10}u + \frac{\sqrt{10}}{10}v$$

Substituting into the equation gives

$$- \frac{5}{2}u^{2} + \frac{5}{2}v^{2} + 10 = 0$$

Writing the equation in standard form:

$$\frac{u^{2}}{4} - \frac{v^{2}}{4} = 1$$

In the rotated coordinates this is a hyperbola centered at $\left(0, 0\right)$ whose transverse axis is along the $u$-direction, with semi-transverse axis $a = 2$ and semi-conjugate axis $b = 2$.
