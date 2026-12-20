---
id: "calc2-npc-lp-06-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$\frac{x^{2}}{4} + \frac{y^{2}}{16} = 1$$

## Hint

Both denominators are positive, so the curve is an ellipse. The larger denominator sits under $y^{2}$, so the major axis is vertical, and $c^{2} = a^{2} - b^{2}$.

## Solution

The equation is already in the standard form $\frac{x^{2}}{b^{2}} + \frac{y^{2}}{a^{2}} = 1$ with positive denominators, so it is an ellipse. The larger denominator is under $y^{2}$, hence the major axis is vertical with

$$a^{2} = 16, \qquad b^{2} = 4, \qquad c^{2} = a^{2} - b^{2} = 16 - 4 = 12,$$

so $a = 4$, $b = 2$, and $c = \sqrt{12} = 2\sqrt{3}$.

- Type: ellipse.
- Vertices: $(0, \pm 4)$.
- Co-vertices: $(\pm 2, 0)$.
- Foci: $(0, \pm 2\sqrt{3})$.
- Eccentricity: $e = \frac{c}{a} = \frac{2\sqrt{3}}{4} = \frac{\sqrt{3}}{2}$.

![Ellipse x^2/4 + y^2/16 = 1 with vertices at (0, +-4) and foci at (0, +-2 sqrt 3)](/diagrams/calc2-npc-lp-06-q06-fig1.svg)
