---
id: "calc2-npc-lp-07-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

8. $y^{2} - 2x - 4y + 10 = 0$

## Hint

Complete the square in $y$. The $x$ term is linear, so the curve is a parabola.

## Solution

$$y^{2} - 4y = 2x - 10$$
$$(y-2)^{2} - 4 = 2x - 10$$
$$(y-2)^{2} = 2(x-3).$$

The parabola opens to the right with vertex $(3, 2)$. Here $4p = 2$, so $p = \frac{1}{2}$, giving focus $\left(\frac{7}{2}, 2\right)$ and directrix $x = \frac{5}{2}$.

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q08-fig1.svg)
