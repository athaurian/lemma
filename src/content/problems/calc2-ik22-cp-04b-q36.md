---
id: "calc2-ik22-cp-04b-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q36.py"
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

16. $\sqrt{3}xy + y^{2} = 1$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. Then complete the square in $u$ and $v$.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = -\frac{1}{\sqrt{3}} = - \frac{\sqrt{3}}{3}$$

$$\cos 2\theta = - \frac{1}{2}, \qquad \sin 2\theta = \frac{\sqrt{3}}{2}$$

$$\cos\theta = \frac{1}{2}, \qquad \sin\theta = \frac{\sqrt{3}}{2}$$

$$x = \frac{1}{2}u - \frac{\sqrt{3}}{2}v, \qquad y = \frac{\sqrt{3}}{2}u + \frac{1}{2}v$$

Substituting into the equation gives

$$\frac{3}{2}u^{2} - \frac{1}{2}v^{2} - 1 = 0$$

Writing the equation in standard form:

$$\frac{u^{2}}{\frac{2}{3}} - \frac{v^{2}}{2} = 1$$

In the rotated coordinates this is a hyperbola centered at $\left(0, 0\right)$ whose transverse axis is along the $u$-direction, with semi-transverse axis $a = \frac{\sqrt{6}}{3}$ and semi-conjugate axis $b = \sqrt{2}$.
