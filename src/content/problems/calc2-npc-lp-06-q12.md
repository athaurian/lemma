---
id: "calc2-npc-lp-06-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$2x^{2} + 10y = 0$$

## Hint

Only $x$ is squared, so the curve is a parabola. Isolate $x^{2}$ and match it to $x^{2} = 4py$.

## Solution

Rewrite the equation as

$$2x^{2} = -10y \quad\Longrightarrow\quad x^{2} = -5y.$$

This is the standard form $x^{2} = 4py$ of a parabola with vertex at the origin and a vertical axis, with

$$4p = -5 \quad\Longrightarrow\quad p = -\frac{5}{4}.$$

Since $p < 0$, the parabola opens downward.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $\left(0, -\frac{5}{4}\right)$.
- Directrix: $y = \frac{5}{4}$.

![Parabola 2x^2 + 10y = 0, that is x^2 = -5y, with focus at (0, -5/4) and directrix y = 5/4](/diagrams/calc2-npc-lp-06-q12-fig1.svg)
