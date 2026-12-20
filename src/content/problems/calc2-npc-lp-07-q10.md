---
id: "calc2-npc-lp-07-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

10. $4x^{2} - 16x - y + 5 = 0$

## Hint

Complete the square in $x$. The $y$ term is linear, so the curve is a parabola.

## Solution

$$4(x^{2} - 4x) = y - 5$$
$$4((x-2)^{2} - 4) = y - 5$$
$$4(x-2)^{2} = y + 11$$
$$(x-2)^{2} = \frac{1}{4}(y+11).$$

The parabola opens upward with vertex $(2, -11)$. Here $4p = \frac{1}{4}$, so $p = \frac{1}{16}$, giving focus $\left(2, -11 + \frac{1}{16}\right) = \left(2, -\frac{175}{16}\right)$ and directrix $y = -11 - \frac{1}{16} = -\frac{177}{16}$.

![Parabola in the original coordinate system with vertex V, focus F, and the directrix dashed](/diagrams/calc2-npc-lp-07-q10-fig1.svg)
