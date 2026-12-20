---
id: "calc2-npc-lp-07-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

12. $x^{2} + 2xy + y^{2} - 8x + 8y = 0$

## Hint

The quadratic part is a perfect square, $(x+y)^{2}$. Rotate by $\theta = 45^\circ$ to align the axes with $x+y$ and $x-y$.

## Solution

Here $A = C = 1$ and $B = 2$, so $\cot 2\theta = 0$ and $\theta = 45^\circ$. Set

$$x = \frac{u-v}{\sqrt{2}}, \qquad y = \frac{u+v}{\sqrt{2}}.$$

Then $x + y = \sqrt{2}\,u$ and $x - y = -\sqrt{2}\,v$, so

$$2u^{2} + 8\sqrt{2}\,v = 0 \iff u^{2} = -4\sqrt{2}\,v.$$

This is a parabola with vertex at the origin, opening toward $-v = \frac{(1,-1)}{\sqrt{2}}$, with $4p = 4\sqrt{2}$ and $p = \sqrt{2}$.

- Type: parabola
- Rotation angle: $\theta = 45^\circ$
- Vertex: $(0, 0)$
- Focus: $(1, -1)$
- Directrix: $x - y = -2$

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q12-fig1.svg)
