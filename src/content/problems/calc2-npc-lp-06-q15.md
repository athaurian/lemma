---
id: "calc2-npc-lp-06-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$9x^{2} - 16y^{2} - 144 = 0$$

## Hint

Move the constant to the right and divide: the squared terms have opposite signs, so the curve is a hyperbola.

## Solution

Rewrite the equation as

$$9x^{2} - 16y^{2} = 144 \quad\Longrightarrow\quad \frac{x^{2}}{16} - \frac{y^{2}}{9} = 1.$$

This is a hyperbola with a horizontal transverse axis, where

$$a^{2} = 16, \qquad b^{2} = 9, \qquad c^{2} = a^{2} + b^{2} = 16 + 9 = 25,$$

so $a = 4$, $b = 3$, and $c = 5$.

- Type: hyperbola.
- Vertices: $(\pm 4, 0)$.
- Foci: $(\pm 5, 0)$.
- Asymptotes: $y = \pm\frac{b}{a}x = \pm\frac{3}{4}x$.

![Hyperbola 9x^2 - 16y^2 = 144 with vertices at (+-4, 0), foci at (+-5, 0) and asymptotes y = +-3/4 x](/diagrams/calc2-npc-lp-06-q15-fig1.svg)
