---
id: "calc2-npc-lp-06-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A - Identifikasi Irisan Kerucut

Tentukan jenis irisan kerucut (parabola, elips, atau hiperbola), koordinat titik fokus, dan titik verteks dari persamaan berikut, kemudian sketsakan grafiknya. Bila berupa parabola, tentukan pula persamaan direktriksnya. Bila berupa hiperbola, tentukan pula persamaan asimtot-asimtotnya. Bila berupa elips, tentukan pula eksentrisitasnya.

$$3y^{2} - 12x = 0$$

## Hint

Only $y$ is squared, so the curve is a parabola. Isolate $y^{2}$ and match it to $y^{2} = 4px$.

## Solution

Rewrite the equation as

$$3y^{2} = 12x \quad\Longrightarrow\quad y^{2} = 4x.$$

This is the standard form $y^{2} = 4px$ of a parabola with vertex at the origin and a horizontal axis, with

$$4p = 4 \quad\Longrightarrow\quad p = 1.$$

Since $p > 0$, the parabola opens to the right.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(1, 0)$.
- Directrix: $x = -1$.

![Parabola 3y^2 - 12x = 0, that is y^2 = 4x, with focus at (1, 0) and directrix x = -1](/diagrams/calc2-npc-lp-06-q11-fig1.svg)
