---
id: "calc2-ik22-cp-04b-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q24.py"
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

4. $xy + x - 2y + 3 = 0$

## Hint

Use the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$ with $\cot 2\theta = \frac{A - C}{B}$ to remove the $xy$ term. Then complete the square in $u$ and $v$.

## Solution

First determine the rotation that removes the $xy$ term.

$$\cot 2\theta = \frac{A - C}{B} = 0$$

$$\cos 2\theta = 0, \qquad \sin 2\theta = 1$$

$$\cos\theta = \frac{\sqrt{2}}{2}, \qquad \sin\theta = \frac{\sqrt{2}}{2}$$

$$x = \frac{\sqrt{2}}{2}u - \frac{\sqrt{2}}{2}v, \qquad y = \frac{\sqrt{2}}{2}u + \frac{\sqrt{2}}{2}v$$

Substituting into the equation gives

$$\frac{1}{2}u^{2} - \frac{1}{2}v^{2} - \frac{\sqrt{2}}{2}u - \frac{3 \sqrt{2}}{2}v + 3 = 0$$

Completing the square and normalizing:

$$\frac{1}{2}\left(u - \frac{\sqrt{2}}{2}\right)^{2} - \frac{1}{2}\left(v + \frac{3 \sqrt{2}}{2}\right)^{2} = -5$$

$$\frac{\left(v + \frac{3 \sqrt{2}}{2}\right)^{2}}{10} - \frac{\left(u - \frac{\sqrt{2}}{2}\right)^{2}}{10} = 1$$

In the rotated coordinates this is a hyperbola centered at $\left(\frac{\sqrt{2}}{2}, - \frac{3 \sqrt{2}}{2}\right)$ whose transverse axis is along the $v$-direction, with semi-transverse axis $a = \sqrt{10}$ and semi-conjugate axis $b = \sqrt{10}$.
