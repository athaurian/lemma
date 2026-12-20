---
id: "calc2-npc-lp-07-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

5. $x^{2} + 6x - 4y + 5 = 0$

## Hint

Complete the square in $x$. The $y$ term is linear, so the curve is a parabola.

## Solution

Complete the square in $x$:

$$x^{2} + 6x = 4y - 5$$
$$(x+3)^{2} - 9 = 4y - 5$$
$$(x+3)^{2} = 4(y+1).$$

The parabola opens upward with vertex $(-3, -1)$. Here $4p = 4$, so $p = 1$, giving focus $(-3, 0)$ and directrix $y = -2$.

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q05-fig1.svg)
