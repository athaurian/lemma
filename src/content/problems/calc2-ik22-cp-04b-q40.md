---
id: "calc2-ik22-cp-04b-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04B - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (14-16 Maret 2023) as 2022/2023 Even."
  - "Radical signs are not part of the PDF text layer. The equation was confirmed against the rendered page."
---

## Problem

Rotasi sumbu untuk menghilangkan suku-xy dalam persamaan berikut dan tuliskan persamaannya dalam bentuk yang standar.

20. $16x^{2} - 8\sqrt{2}xy + 2y^{2} + \left(8\sqrt{2} - 3\right)x - \left(6\sqrt{2} + 4\right)y = 7$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. The rotated equation then has only one squared variable.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = -\frac{14}{8 \sqrt{2}} = - \frac{7 \sqrt{2}}{8}$$

$$\cos 2\theta = - \frac{7}{9}, \qquad \sin 2\theta = \frac{4 \sqrt{2}}{9}$$

$$\cos\theta = \frac{1}{3}, \qquad \sin\theta = \frac{2 \sqrt{2}}{3}$$

$$x = \frac{1}{3}u - \frac{2 \sqrt{2}}{3}v, \qquad y = \frac{2 \sqrt{2}}{3}u + \frac{1}{3}v$$

Substituting into the equation gives

$$18v^{2} - 9u - 12v - 7 = 0$$

Completing the square and normalizing:

$$18\left(v - \frac{1}{3}\right)^{2} - 9\left(u + 1\right) = 0$$

$$\left(v - \frac{1}{3}\right)^{2} = \frac{1}{2}\left(u + 1\right)$$

In the rotated coordinates this is a parabola with vertex $\left(-1, \frac{1}{3}\right)$ opening in the positive $u$-direction, with $4p = \frac{1}{2}$ (so $p = \frac{1}{8}$).
