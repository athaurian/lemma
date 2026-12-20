---
id: "calc2-npc-lp-07-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

6. $4x^{2} + 16x + y^{2} - 6y - 3 = 0$

## Hint

Complete the square in both variables, then compare the denominators.

## Solution

Complete the square in both variables:

$$4(x^{2} + 4x) + (y^{2} - 6y) = 3$$
$$4((x+2)^{2} - 4) + ((y-3)^{2} - 9) = 3$$
$$4(x+2)^{2} + (y-3)^{2} = 28$$
$$\frac{(x+2)^{2}}{7} + \frac{(y-3)^{2}}{28} = 1.$$

The larger denominator is under $y^{2}$, so the ellipse has a vertical major axis with center $(-2, 3)$, $a^{2} = 28$, $b^{2} = 7$ and $c^{2} = a^{2} - b^{2} = 21$.

- Type: ellipse
- Center: $(-2, 3)$
- Vertices: $(-2, 3 \pm 2\sqrt{7})$
- Co-vertices: $(-2 \pm \sqrt{7}, 3)$
- Foci: $(-2, 3 \pm \sqrt{21})$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q06-fig1.svg)
