---
id: "calc2-npc-lp-06-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$25x^{2} + 16y^{2} - 400 = 0$$

## Hint

Move the constant to the right and divide by it: both squared terms are positive, so the curve is an ellipse.

## Solution

Rewrite the equation as

$$25x^{2} + 16y^{2} = 400 \quad\Longrightarrow\quad \frac{x^{2}}{16} + \frac{y^{2}}{25} = 1.$$

Both denominators are positive, so the curve is an ellipse. The larger denominator is under $y^{2}$, hence the major axis is vertical with

$$a^{2} = 25, \qquad b^{2} = 16, \qquad c^{2} = a^{2} - b^{2} = 25 - 16 = 9,$$

so $a = 5$, $b = 4$, and $c = 3$.

- Type: ellipse.
- Vertices: $(0, \pm 5)$.
- Co-vertices: $(\pm 4, 0)$.
- Foci: $(0, \pm 3)$.
- Eccentricity: $e = \frac{c}{a} = \frac{3}{5}$.

![Ellipse 25x^2 + 16y^2 = 400 with vertices at (0, +-5) and foci at (0, +-3)](/diagrams/calc2-npc-lp-06-q14-fig1.svg)
