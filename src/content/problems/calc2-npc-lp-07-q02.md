---
id: "calc2-npc-lp-07-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

2. $3x^{2} + 3y^{2} + 18x - 6y + 18 = 0$

## Hint

Divide by the common factor $3$ first, then complete the square.

## Solution

Divide by $3$ and group the terms:

$$x^{2} + y^{2} + 6x - 2y + 6 = 0$$
$$(x^{2} + 6x + 9) + (y^{2} - 2y + 1) = 9 + 1 - 6$$
$$(x+3)^{2} + (y-1)^{2} = 4.$$

The curve is a circle, the special case of an ellipse whose two foci coincide. Its center is $(-3, 1)$ and its radius is $2$. Both foci coincide with the center $(-3, 1)$, and the diameter endpoints are $(-1, 1)$, $(-5, 1)$, $(-3, 3)$, $(-3, -1)$.

![Circle in the original coordinate system with its center C marked](/diagrams/calc2-npc-lp-07-q02-fig1.svg)
