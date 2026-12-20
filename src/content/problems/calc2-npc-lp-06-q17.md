---
id: "calc2-npc-lp-06-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$x^{2} - 8y = 0$$

## Hint

Only $x$ is squared, so the curve is a parabola. Isolate $y$ and match to $x^{2} = 4py$.

## Solution

Rewrite the equation as

$$x^{2} = 8y.$$

This is the standard form $x^{2} = 4py$ of a parabola with vertex at the origin and a vertical axis, with

$$4p = 8 \quad\Longrightarrow\quad p = 2.$$

Since $p > 0$, the parabola opens upward.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(0, 2)$.
- Directrix: $y = -2$.

![Parabola x^2 - 8y = 0, that is x^2 = 8y, with focus at (0, 2) and directrix y = -2](/diagrams/calc2-npc-lp-06-q17-fig1.svg)
