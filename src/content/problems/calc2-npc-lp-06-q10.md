---
id: "calc2-npc-lp-06-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$16x^{2} - 9y^{2} = 144$$

## Hint

The squared terms have opposite signs, so the curve is a hyperbola. Divide by $144$ first.

## Solution

Divide both sides by $144$:

$$\frac{x^{2}}{9} - \frac{y^{2}}{16} = 1.$$

The equation has the standard form of a hyperbola with a horizontal transverse axis, where

$$a^{2} = 9, \qquad b^{2} = 16, \qquad c^{2} = a^{2} + b^{2} = 9 + 16 = 25,$$

so $a = 3$, $b = 4$, and $c = 5$.

- Type: hyperbola.
- Vertices: $(\pm 3, 0)$.
- Foci: $(\pm 5, 0)$.
- Asymptotes: $y = \pm\frac{b}{a}x = \pm\frac{4}{3}x$.

![Hyperbola 16x^2 - 9y^2 = 144 with vertices at (+-3, 0), foci at (+-5, 0) and asymptotes y = +-4/3 x](/diagrams/calc2-npc-lp-06-q10-fig1.svg)
