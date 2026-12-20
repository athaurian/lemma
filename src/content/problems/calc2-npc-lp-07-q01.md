---
id: "calc2-npc-lp-07-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

1. $4x^{2} + 16x + 9y^{2} - 18y - 11 = 0$

## Hint

Complete the square in $x$ and in $y$ to bring the equation to standard form.

## Solution

Group the quadratic and linear terms and complete the square:

$$4(x^{2} + 4x) + 9(y^{2} - 2y) = 11$$
$$4((x+2)^{2} - 4) + 9((y-1)^{2} - 1) = 11$$
$$4(x+2)^{2} + 9(y-1)^{2} = 36$$
$$\frac{(x+2)^{2}}{9} + \frac{(y-1)^{2}}{4} = 1.$$

Both denominators are positive, so the curve is an ellipse. Its center is $(-2, 1)$, the semi-major axis is $a = 3$ along the $x$ direction, and the semi-minor axis is $b = 2$. Then $c = \sqrt{a^{2} - b^{2}} = \sqrt{5}$.

- Type: ellipse
- Center: $(-2, 1)$
- Vertices: $(1, 1)$ and $(-5, 1)$
- Co-vertices: $(-2, 3)$ and $(-2, -1)$
- Foci: $(-2 \pm \sqrt{5}, 1)$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q01-fig1.svg)
