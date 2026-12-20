---
id: "calc2-ik22-cp-04b-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q31.py"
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

11. $9x^{2} + 24xy + 16y^{2} + 90x - 130y = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. The rotated equation then has only one squared variable.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = -\frac{7}{24}$$

$$\cos 2\theta = - \frac{7}{25}, \qquad \sin 2\theta = \frac{24}{25}$$

$$\cos\theta = \frac{3}{5}, \qquad \sin\theta = \frac{4}{5}$$

$$x = \frac{3}{5}u - \frac{4}{5}v, \qquad y = \frac{4}{5}u + \frac{3}{5}v$$

Substituting into the equation gives

$$25u^{2} - 50u - 150v = 0$$

Completing the square and normalizing:

$$25\left(u - 1\right)^{2} - 150\left(v + \frac{1}{6}\right) = 0$$

$$\left(u - 1\right)^{2} = 6\left(v + \frac{1}{6}\right)$$

In the rotated coordinates this is a parabola with vertex $\left(1, - \frac{1}{6}\right)$ opening in the positive $v$-direction, with $4p = 6$ (so $p = \frac{3}{2}$).
