---
id: "calc2-npc-lp-07-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

13. $5x^{2} + 6xy + 5y^{2} - 8 = 0$

## Hint

Since $A = C$, rotate by $\theta = 45^\circ$ with $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$.

## Solution

$A = C = 5$ and $B = 6$, so $\cot 2\theta = 0$ and $\theta = 45^\circ$. With

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}},$$

the quadratic form becomes $5(u^{2}+v^{2}) + 6\frac{u^{2}-v^{2}}{2} = 8u^{2} + 2v^{2}$, hence

$$8u^{2} + 2v^{2} = 8 \iff \frac{u^{2}}{1} + \frac{v^{2}}{4} = 1.$$

This is an ellipse centered at the origin. The major axis ($a = 2$) lies along $v = \frac{(-1,1)}{\sqrt{2}}$ and the minor axis ($b = 1$) along $u = \frac{(1,1)}{\sqrt{2}}$, with $c = \sqrt{3}$.

- Type: ellipse
- Rotation angle: $\theta = 45^\circ$
- Center: $(0, 0)$
- Vertices: $(-\sqrt{2}, \sqrt{2})$ and $(\sqrt{2}, -\sqrt{2})$
- Foci: $\left(-\frac{\sqrt{6}}{2}, \frac{\sqrt{6}}{2}\right)$ and $\left(\frac{\sqrt{6}}{2}, -\frac{\sqrt{6}}{2}\right)$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q13-fig1.svg)
