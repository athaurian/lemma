---
id: "calc2-npc-lp-06-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$5x^{2} + 5y^{2} - 45 = 0$$

## Hint

Both squared terms are positive with equal coefficients, so the curve is a circle, the special case of an ellipse with equal axes.

## Solution

Divide by $5$ and move the constant:

$$x^{2} + y^{2} = 9.$$

This is a circle of radius $3$ centered at the origin. It is the special case of an ellipse with $a = b = 3$, so $c = 0$ and the eccentricity is $0$.

- Type: circle (an ellipse with equal axes).
- Center: $(0, 0)$.
- Foci: both coincide with the center, $(0, 0)$.
- Vertices: no distinguished vertex, since every point is at distance $3$ from the center, for example $(\pm 3, 0)$ and $(0, \pm 3)$.
- Eccentricity: $e = \frac{c}{a} = 0$.

![Circle 5x^2 + 5y^2 - 45 = 0, that is x^2 + y^2 = 9, of radius 3 centered at the origin](/diagrams/calc2-npc-lp-06-q19-fig1.svg)
