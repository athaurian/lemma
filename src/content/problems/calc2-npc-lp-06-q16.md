---
id: "calc2-npc-lp-06-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$4y^{2} - 25x^{2} - 100 = 0$$

## Hint

Move the constant to the right and divide: the squared terms have opposite signs, and the positive one is under $y^{2}$, so the transverse axis is vertical.

## Solution

Rewrite the equation as

$$4y^{2} - 25x^{2} = 100 \quad\Longrightarrow\quad \frac{y^{2}}{25} - \frac{x^{2}}{4} = 1.$$

This is a hyperbola with a vertical transverse axis, where

$$a^{2} = 25, \qquad b^{2} = 4, \qquad c^{2} = a^{2} + b^{2} = 25 + 4 = 29,$$

so $a = 5$, $b = 2$, and $c = \sqrt{29}$.

- Type: hyperbola.
- Vertices: $(0, \pm 5)$.
- Foci: $(0, \pm\sqrt{29})$.
- Asymptotes: $y = \pm\frac{a}{b}x = \pm\frac{5}{2}x$.

![Hyperbola 4y^2 - 25x^2 = 100 with vertices at (0, +-5), foci at (0, +-sqrt 29) and asymptotes y = +-5/2 x](/diagrams/calc2-npc-lp-06-q16-fig1.svg)
