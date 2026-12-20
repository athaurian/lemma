---
id: "calc2-npc-lp-07-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

9. $x^{2} + 4x + 9y^{2} - 18y + 4 = 0$

## Hint

Group the $x$ terms and the $y$ terms, then complete both squares.

## Solution

$$(x^{2} + 4x) + 9(y^{2} - 2y) = -4$$
$$((x+2)^{2} - 4) + 9((y-1)^{2} - 1) = -4$$
$$(x+2)^{2} + 9(y-1)^{2} = 9$$
$$\frac{(x+2)^{2}}{9} + (y-1)^{2} = 1.$$

Both denominators are positive, so the curve is an ellipse with a horizontal major axis. The center is $(-2, 1)$, $a^{2} = 9$, $b^{2} = 1$ and $c^{2} = 8$.

- Type: ellipse
- Center: $(-2, 1)$
- Vertices: $(1, 1)$ and $(-5, 1)$
- Co-vertices: $(-2, 2)$ and $(-2, 0)$
- Foci: $(-2 \pm 2\sqrt{2}, 1)$

![Ellipse in the original coordinate system with center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q09-fig1.svg)
