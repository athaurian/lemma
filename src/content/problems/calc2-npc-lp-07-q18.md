---
id: "calc2-npc-lp-07-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), sudut rotasi $\theta$, koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya pada sistem koordinat asli. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya.

(Tips: Gunakan rotasi sumbu — dan bila perlu dilanjutkan dengan translasi — untuk menyederhanakan persamaan.)

18. $y^{2} - 8x - 4y + 12 = 0$

## Hint

There is no $xy$ term, so $\theta = 0$. Complete the square in $y$.

## Solution

The equation has no $xy$ term, so no rotation is needed, $\theta = 0$. Complete the square in $y$:

$$y^{2} - 4y = 8x - 12$$
$$(y-2)^{2} - 4 = 8x - 12$$
$$(y-2)^{2} = 8(x-1).$$

This is a parabola opening to the right with vertex $(1, 2)$ and $4p = 8$, so $p = 2$.

- Type: parabola
- Rotation angle: $\theta = 0$
- Vertex: $(1, 2)$
- Focus: $(3, 2)$
- Directrix: $x = -1$

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q18-fig1.svg)
