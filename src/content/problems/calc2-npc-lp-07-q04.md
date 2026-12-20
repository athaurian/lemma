---
id: "calc2-npc-lp-07-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source prints '- 36' without a variable. The equation is solved exactly as printed."
---

## Problem

Bagian A

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya

(Tips: Gunakan translasi sumbu untuk menyederhanakan persamaan)

4. $9x^{2} - 4y^{2} - 36 + 32y - 64 = 0$

## Hint

Collect the constant terms, then complete the square in $y$.

## Solution

Combine the constant terms and complete the square in $y$:

$$9x^{2} - 4(y^{2} - 8y) - 100 = 0$$
$$9x^{2} - 4((y-4)^{2} - 16) - 100 = 0$$
$$9x^{2} - 4(y-4)^{2} = 36$$
$$\frac{x^{2}}{4} - \frac{(y-4)^{2}}{9} = 1.$$

The signs differ, so the curve is a hyperbola with center $(0, 4)$, transverse axis along the $x$ direction, $a = 2$ and $b = 3$. Then $c = \sqrt{a^{2} + b^{2}} = \sqrt{13}$.

- Type: hyperbola
- Center: $(0, 4)$
- Vertices: $(2, 4)$ and $(-2, 4)$
- Foci: $(\sqrt{13}, 4)$ and $(-\sqrt{13}, 4)$
- Asymptotes: $y - 4 = \pm \frac{3}{2}x$

![Hyperbola in the original coordinate system with dashed asymptotes and center C, vertices V1 and V2, and foci F1 and F2 marked](/diagrams/calc2-npc-lp-07-q04-fig1.svg)
