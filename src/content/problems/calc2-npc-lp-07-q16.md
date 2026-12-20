---
id: "calc2-npc-lp-07-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

16. $x^{2} - 4xy + y^{2} - 6 = 0$

## Hint

Since $A = C$, rotate by $\theta = 45^\circ$ with $x = \frac{u-v}{\sqrt{2}}$ and $y = \frac{u+v}{\sqrt{2}}$.

## Solution

$A = C = 1$ and $B = -4$, so $\cot 2\theta = 0$ and $\theta = 45^\circ$. With

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}},$$

the quadratic form becomes $(u^{2}+v^{2}) - 2(u^{2}-v^{2}) = -u^{2} + 3v^{2}$, hence

$$-u^{2} + 3v^{2} = 6 \iff \frac{v^{2}}{2} - \frac{u^{2}}{6} = 1.$$

This is a hyperbola centered at the origin with its transverse axis along $v = \frac{(-1,1)}{\sqrt{2}}$. Here $a^{2} = 2$, $b^{2} = 6$ and $c^{2} = 8$. The asymptotes satisfy $v = \pm\frac{u}{\sqrt{3}}$, which in the original coordinates are the lines $y = (2+\sqrt{3})x$ and $y = (2-\sqrt{3})x$.

- Type: hyperbola
- Rotation angle: $\theta = 45^\circ$
- Center: $(0, 0)$
- Vertices: $(-1, 1)$ and $(1, -1)$
- Foci: $(-2, 2)$ and $(2, -2)$
- Asymptotes: $y = (2+\sqrt{3})x$ and $y = (2-\sqrt{3})x$

![Hyperbola in the original coordinate system with dashed asymptotes and center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q16-fig1.svg)
