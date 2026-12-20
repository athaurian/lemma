---
id: "calc2-ik22-cp-04a-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04A - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source asks for a sketch but prints none. The sketch is derived from the computed conic parameters, drawn as monochrome TikZ, and checked as a rasterized SVG."
---

## Problem

Bagian A

Tentukan jenisnya, titik fokus, dan titik verteks irisan kerucut berikut, kemudian gambarkan. Bila merupakan hiperbola, tentukan pula persamaan asimtot-nya.

$$(x + 2)^{2} = 8(y - 3)$$

## Hint

Match with $(x - h)^{2} = 4p(y - k)$ to read the vertex and $p$ directly.

## Solution

The equation is already in the form $(x - h)^{2} = 4p(y - k)$ with

$$h = -2, \qquad k = 3, \qquad 4p = 8, \qquad p = 2.$$

Because the squared term is in $x$, the axis is vertical, and $p > 0$ means the parabola opens upward.

- Type: parabola.
- Vertex: $(h, k) = (-2, 3)$.
- Focus: $(h, k + p) = (-2, 5)$.
- Directrix: $y = k - p = 1$.

![Parabola (x+2)^2 = 8(y-3) opening upward with vertex at -2, 3, focus at -2, 5, and dashed directrix y = 1](/diagrams/calc2-ik22-cp-04a-q11-fig1.svg)