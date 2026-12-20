---
id: "calc2-ik22-cp-04b-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q30.py"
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

10. $16x^{2} - 24xy + 9y^{2} - 60x - 80y + 100 = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. The rotated equation then has only one squared variable.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = -\frac{7}{24}$$

$$\cos 2\theta = - \frac{7}{25}, \qquad \sin 2\theta = \frac{24}{25}$$

$$\cos\theta = \frac{3}{5}, \qquad \sin\theta = \frac{4}{5}$$

$$x = \frac{3}{5}u - \frac{4}{5}v, \qquad y = \frac{4}{5}u + \frac{3}{5}v$$

Substituting into the equation gives

$$25v^{2} - 100u + 100 = 0$$

Completing the square and normalizing:

$$25v^{2} - 100\left(u - 1\right) = 0$$

$$v^{2} = 4\left(u - 1\right)$$

In the rotated coordinates this is a parabola with vertex $\left(1, 0\right)$ opening in the positive $u$-direction, with $4p = 4$ (so $p = 1$).
