---
id: "calc2-npc-lp-06-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$\frac{x^{2}}{9} - \frac{y^{2}}{16} = 1$$

## Hint

A difference of two squares with right-hand side $1$ is a hyperbola. The positive term fixes the transverse axis, and here $c^{2} = a^{2} + b^{2}$.

## Solution

The equation is in the standard form $\frac{x^{2}}{a^{2}} - \frac{y^{2}}{b^{2}} = 1$ of a hyperbola with a horizontal transverse axis, where

$$a^{2} = 9, \qquad b^{2} = 16, \qquad c^{2} = a^{2} + b^{2} = 9 + 16 = 25,$$

so $a = 3$, $b = 4$, and $c = 5$.

- Type: hyperbola.
- Vertices: $(\pm 3, 0)$.
- Foci: $(\pm 5, 0)$.
- Asymptotes: $y = \pm\frac{b}{a}x = \pm\frac{4}{3}x$.

![Hyperbola x^2/9 - y^2/16 = 1 with vertices at (+-3, 0), foci at (+-5, 0) and asymptotes y = +-4/3 x](/diagrams/calc2-npc-lp-06-q07-fig1.svg)
