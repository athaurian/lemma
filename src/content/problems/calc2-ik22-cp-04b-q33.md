---
id: "calc2-ik22-cp-04b-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q33.py"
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

13. $x^{2} - 2xy + y^{2} - x - y = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. The rotated equation then has only one squared variable.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = 0$$

$$\cos 2\theta = 0, \qquad \sin 2\theta = 1$$

$$\cos\theta = \frac{\sqrt{2}}{2}, \qquad \sin\theta = \frac{\sqrt{2}}{2}$$

$$x = \frac{\sqrt{2}}{2}u - \frac{\sqrt{2}}{2}v, \qquad y = \frac{\sqrt{2}}{2}u + \frac{\sqrt{2}}{2}v$$

Substituting into the equation gives

$$2v^{2} - \sqrt{2}u = 0$$

Writing the equation in standard form:

$$v^{2} = \frac{\sqrt{2}}{2}u$$

In the rotated coordinates this is a parabola with vertex $\left(0, 0\right)$ opening in the positive $u$-direction, with $4p = \frac{\sqrt{2}}{2}$ (so $p = \frac{\sqrt{2}}{8}$).
