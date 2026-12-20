---
id: "calc2-npc-lp-07-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

3. $2x^{2} - 12x - 16y - 14 = 0$

## Hint

Complete the square in $x$. The $y$ term is linear, so the curve is a parabola.

## Solution

Move the $y$ term to the right and complete the square in $x$:

$$2(x^{2} - 6x) = 16y + 14$$
$$2((x-3)^{2} - 9) = 16y + 14$$
$$2(x-3)^{2} = 16y + 32$$
$$(x-3)^{2} = 8(y+2).$$

This is a parabola opening upward with vertex $(3, -2)$. Since $4p = 8$, $p = 2$, so the focus is $(3, 0)$ and the directrix is $y = -4$.

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q03-fig1.svg)
