---
id: "calc2-npc-lp-07-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

7. $x^{2} + 2x + 9y^{2} - 54y + 73 = 0$

## Hint

Group the $x$ terms and the $y$ terms, then complete both squares.

## Solution

$$(x^{2} + 2x) + 9(y^{2} - 6y) = -73$$
$$((x+1)^{2} - 1) + 9((y-3)^{2} - 9) = -73$$
$$(x+1)^{2} + 9(y-3)^{2} = 9$$
$$\frac{(x+1)^{2}}{9} + \frac{(y-3)^{2}}{1} = 1.$$

Both denominators are positive, so the curve is an ellipse with a horizontal major axis. The center is $(-1, 3)$, $a^{2} = 9$, $b^{2} = 1$ and $c^{2} = 8$.

- Type: ellipse
- Center: $(-1, 3)$
- Vertices: $(2, 3)$ and $(-4, 3)$
- Co-vertices: $(-1, 4)$ and $(-1, 2)$
- Foci: $(-1 \pm 2\sqrt{2}, 3)$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q07-fig1.svg)
