---
id: "calc2-npc-lp-06-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$9x^{2} + 4y^{2} = 36$$

## Hint

Both squared terms are positive, so the curve is an ellipse. Divide by the constant to reach standard form, then compare the denominators.

## Solution

Divide both sides by $36$:

$$\frac{x^{2}}{4} + \frac{y^{2}}{9} = 1.$$

Both denominators are positive, so the curve is an ellipse. The larger denominator is under $y^{2}$, hence the major axis is vertical with

$$a^{2} = 9, \qquad b^{2} = 4, \qquad c^{2} = a^{2} - b^{2} = 9 - 4 = 5,$$

so $a = 3$, $b = 2$, and $c = \sqrt{5}$.

- Type: ellipse.
- Vertices: $(0, \pm 3)$.
- Co-vertices: $(\pm 2, 0)$.
- Foci: $(0, \pm\sqrt{5})$.
- Eccentricity: $e = \frac{c}{a} = \frac{\sqrt{5}}{3}$.

![Ellipse 9x^2 + 4y^2 = 36 with vertices at (0, +-3) and foci at (0, +-sqrt 5)](/diagrams/calc2-npc-lp-06-q09-fig1.svg)
