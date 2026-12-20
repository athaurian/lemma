---
id: "calc2-ik22-cp-04b-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q28.py"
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

8. $13x^{2} + 6\sqrt{3}xy + 7y^{2} - 16 = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. Then complete the square in $u$ and $v$.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = \frac{6}{6 \sqrt{3}} = \frac{\sqrt{3}}{3}$$

$$\cos 2\theta = \frac{1}{2}, \qquad \sin 2\theta = \frac{\sqrt{3}}{2}$$

$$\cos\theta = \frac{\sqrt{3}}{2}, \qquad \sin\theta = \frac{1}{2}$$

$$x = \frac{\sqrt{3}}{2}u - \frac{1}{2}v, \qquad y = \frac{1}{2}u + \frac{\sqrt{3}}{2}v$$

Substituting into the equation gives

$$16u^{2} + 4v^{2} - 16 = 0$$

Writing the equation in standard form:

$$u^{2} + \frac{v^{2}}{4} = 1$$

In the rotated coordinates this is an ellipse centered at $\left(0, 0\right)$, with semi-major axis $2$ along the $v$-direction and semi-minor axis $1$ along the $u$-direction.
