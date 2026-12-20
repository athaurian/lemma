---
id: "calc2-npc-lp-06-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$\frac{x^{2}}{25} + \frac{y^{2}}{9} = 1$$

## Hint

Both denominators are positive, so the curve is an ellipse. The larger denominator sits under the variable of the major axis, and $c^{2} = a^{2} - b^{2}$.

## Solution

The equation is already in the standard form $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$ with positive denominators, so it is an ellipse. The larger denominator is under $x^{2}$, hence the major axis is horizontal with

$$a^{2} = 25, \qquad b^{2} = 9, \qquad c^{2} = a^{2} - b^{2} = 25 - 9 = 16,$$

so $a = 5$, $b = 3$, and $c = 4$.

- Type: ellipse.
- Vertices: $(\pm 5, 0)$.
- Co-vertices: $(0, \pm 3)$.
- Foci: $(\pm 4, 0)$.
- Eccentricity: $e = \frac{c}{a} = \frac{4}{5}$.

![Ellipse x^2/25 + y^2/9 = 1 with vertices at (+-5, 0) and foci at (+-4, 0)](/diagrams/calc2-npc-lp-06-q05-fig1.svg)
