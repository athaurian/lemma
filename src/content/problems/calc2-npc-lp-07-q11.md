---
id: "calc2-npc-lp-07-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

11. $2x^{2} + xy + 2y^{2} - 3x + 3y - 9 = 0$

## Hint

Since $A = C$, the rotation that removes the $xy$ term is $\theta = 45^\circ$. Substitute $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$, then complete the square.

## Solution

Here $A = C = 2$ and $B = 1$, so $\cot 2\theta = \frac{A-C}{B} = 0$, hence $2\theta = 90^\circ$ and $\theta = 45^\circ$. Set

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}}.$$

Using $x^{2} + y^{2} = u^{2} + v^{2}$ and $xy = \frac{u^{2}-v^{2}}{2}$:

$$2(u^{2}+v^{2}) + \frac{u^{2}-v^{2}}{2} - 3\frac{u-v}{\sqrt{2}} + 3\frac{u+v}{\sqrt{2}} - 9 = 0$$
$$\frac{5}{2}u^{2} + \frac{3}{2}v^{2} + 3\sqrt{2}\,v - 9 = 0$$
$$\frac{5}{2}u^{2} + \frac{3}{2}(v+\sqrt{2})^{2} = 12$$
$$\frac{u^{2}}{24/5} + \frac{(v+\sqrt{2})^{2}}{8} = 1.$$

This is an ellipse. Its center is $u = 0$, $v = -\sqrt{2}$, which maps back to $(x, y) = (1, -1)$. The major axis ($a = 2\sqrt{2}$) lies along the $v$ direction $\frac{(-1,1)}{\sqrt{2}}$, the line $y = -x$, and the minor axis ($b = \frac{2\sqrt{6}}{\sqrt{5}}$) lies along $u = \frac{(1,1)}{\sqrt{2}}$. With $c^{2} = 8 - \frac{24}{5} = \frac{16}{5}$:

- Type: ellipse
- Rotation angle: $\theta = 45^\circ$
- Center: $(1, -1)$
- Vertices: $(-1, 1)$ and $(3, -3)$
- Foci: $\left(1 - \frac{2\sqrt{10}}{5}, -1 + \frac{2\sqrt{10}}{5}\right)$ and $\left(1 + \frac{2\sqrt{10}}{5}, -1 - \frac{2\sqrt{10}}{5}\right)$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q11-fig1.svg)
