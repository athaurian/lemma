---
id: "calc2-npc-lp-07-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

20. $x^{2} + 2xy + y^{2} - 6x + 6y - 9 = 0$

## Hint

The quadratic part is $(x+y)^{2}$. Rotate by $\theta = 45^\circ$ to align the axes with $x+y$ and $x-y$.

## Solution

$A = C = 1$ and $B = 2$, so $\cot 2\theta = 0$ and $\theta = 45^\circ$. With

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}},$$

we have $x + y = \sqrt{2}\,u$ and $x - y = -\sqrt{2}\,v$, so

$$2u^{2} + 6\sqrt{2}\,v - 9 = 0 \iff u^{2} = -3\sqrt{2}\left(v - \frac{3\sqrt{2}}{4}\right).$$

This is a parabola opening toward $-v = \frac{(1,-1)}{\sqrt{2}}$ with $4p = 3\sqrt{2}$, so $p = \frac{3\sqrt{2}}{4}$.

- Type: parabola
- Rotation angle: $\theta = 45^\circ$
- Vertex: $\left(-\frac{3}{4}, \frac{3}{4}\right)$
- Focus: $(0, 0)$
- Directrix: $x - y = -3$

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q20-fig1.svg)
