---
id: "calc2-npc-lp-06-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$4x^{2} - 9y^{2} - 36 = 0$$

## Hint

Move the constant to the right and divide: the squared terms have opposite signs, so the curve is a hyperbola.

## Solution

Rewrite the equation as

$$4x^{2} - 9y^{2} = 36 \quad\Longrightarrow\quad \frac{x^{2}}{9} - \frac{y^{2}}{4} = 1.$$

This is a hyperbola with a horizontal transverse axis, where

$$a^{2} = 9, \qquad b^{2} = 4, \qquad c^{2} = a^{2} + b^{2} = 9 + 4 = 13,$$

so $a = 3$, $b = 2$, and $c = \sqrt{13}$.

- Type: hyperbola.
- Vertices: $(\pm 3, 0)$.
- Foci: $(\pm\sqrt{13}, 0)$.
- Asymptotes: $y = \pm\frac{b}{a}x = \pm\frac{2}{3}x$.

![Hyperbola 4x^2 - 9y^2 = 36 with vertices at (+-3, 0), foci at (+-sqrt 13, 0) and asymptotes y = +-2/3 x](/diagrams/calc2-npc-lp-06-q13-fig1.svg)
