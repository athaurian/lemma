---
id: "calc2-npc-lp-06-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$36x^{2} + 25y^{2} - 900 = 0$$

## Hint

Move the constant to the right and divide by it: both squared terms are positive, so the curve is an ellipse.

## Solution

Rewrite the equation as

$$36x^{2} + 25y^{2} = 900 \quad\Longrightarrow\quad \frac{x^{2}}{25} + \frac{y^{2}}{36} = 1.$$

Both denominators are positive, so the curve is an ellipse. The larger denominator is under $y^{2}$, hence the major axis is vertical with

$$a^{2} = 36, \qquad b^{2} = 25, \qquad c^{2} = a^{2} - b^{2} = 36 - 25 = 11,$$

so $a = 6$, $b = 5$, and $c = \sqrt{11}$.

- Type: ellipse.
- Vertices: $(0, \pm 6)$.
- Co-vertices: $(\pm 5, 0)$.
- Foci: $(0, \pm\sqrt{11})$.
- Eccentricity: $e = \frac{c}{a} = \frac{\sqrt{11}}{6}$.

![Ellipse 36x^2 + 25y^2 = 900 with vertices at (0, +-6) and foci at (0, +-sqrt 11)](/diagrams/calc2-npc-lp-06-q20-fig1.svg)
