---
id: "calc2-npc-lp-06-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$\frac{y^{2}}{4} - \frac{x^{2}}{9} = 1$$

## Hint

The positive term is the one under $y^{2}$, so the transverse axis is vertical. Use $c^{2} = a^{2} + b^{2}$ and $y = \pm\frac{a}{b}x$ for the asymptotes.

## Solution

The equation is in the standard form $\frac{y^{2}}{a^{2}} - \frac{x^{2}}{b^{2}} = 1$ of a hyperbola with a vertical transverse axis, where

$$a^{2} = 4, \qquad b^{2} = 9, \qquad c^{2} = a^{2} + b^{2} = 4 + 9 = 13,$$

so $a = 2$, $b = 3$, and $c = \sqrt{13}$.

- Type: hyperbola.
- Vertices: $(0, \pm 2)$.
- Foci: $(0, \pm\sqrt{13})$.
- Asymptotes: $y = \pm\frac{a}{b}x = \pm\frac{2}{3}x$.

![Hyperbola y^2/4 - x^2/9 = 1 with vertices at (0, +-2), foci at (0, +-sqrt 13) and asymptotes y = +-2/3 x](/diagrams/calc2-npc-lp-06-q08-fig1.svg)
