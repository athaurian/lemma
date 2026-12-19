---
id: "calc2-uts-2026-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 9
question_label: "9"
points: 15
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 10)"
rubric_files: []
has_diagram: true
---

## Problem

Tentukan jenis irisan kerucut berdasarkan persamaan di bawah ini dan berikan sketsanya.

$$4x^2 + xy + 4y^2 = 56$$

## Hint

Write the equation as $4x^2 + xy + 4y^2 - 56 = 0$ and compute the discriminant $B^2 - 4AC$. Since $B \neq 0$ the axes are rotated, and because $A = C$ a rotation by $45^\circ$ removes the cross term.

## Solution

Write the equation in the general form $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$:
$$4x^2 + xy + 4y^2 - 56 = 0, \qquad A = 4, \quad B = 1, \quad C = 4, \quad D = E = 0, \quad F = -56.$$
The discriminant is
$$B^2 - 4AC = 1 - 4 \cdot 4 \cdot 4 = -63 < 0,$$
so the conic is an **ellipse**. Since $B \neq 0$ the ellipse is rotated, and since $A = C$ the rotation angle satisfies $\cot 2\theta = \frac{A-C}{B} = 0$, that is $\theta = 45^\circ$.

Set
$$x = \frac{u-v}{\sqrt2}, \qquad y = \frac{u+v}{\sqrt2}.$$
Then $x^2 + y^2 = u^2 + v^2$ and $xy = \frac{u^2-v^2}{2}$, so
$$4x^2 + xy + 4y^2 = 4(u^2+v^2) + \frac{u^2-v^2}{2} = \frac92 u^2 + \frac72 v^2.$$
The equation becomes
$$\frac92 u^2 + \frac72 v^2 = 56 \implies 9u^2 + 7v^2 = 112 \implies \boxed{\frac{u^2}{112/9} + \frac{v^2}{16} = 1}.$$

**Sketch.** The ellipse is centered at the origin and tilted by $45^\circ$. Its major axis lies along the line $y = -x$ (the $v$-axis) with vertices at $(2\sqrt2, -2\sqrt2)$ and $(-2\sqrt2, 2\sqrt2)$, and its minor axis lies along $y = x$ (the $u$-axis) with endpoints at $\left(\pm\frac{2\sqrt{14}}{3}, \pm\frac{2\sqrt{14}}{3}\right)$. The semi-axes are $4$ and $\frac{4\sqrt7}{3} \approx 3.53$.

![Ellipse 4x^2 + xy + 4y^2 = 56 centered at the origin, with its axes along the lines y = x and y = -x](/diagrams/calc2-uts-2026-q09-fig1.svg)
