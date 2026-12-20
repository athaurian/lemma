---
id: "calc2-ik22-cp-04a-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q09.py"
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

$$x^{2} = 6y$$

## Hint

This is a parabola opening upward. Match it with $x^{2} = 4py$ to find $p$.

## Solution

The equation has a single squared variable, so it is a parabola. Comparing $x^{2} = 6y$ with $x^{2} = 4py$ gives

$$4p = 6, \qquad p = \frac{3}{2}.$$

Because $p > 0$ the parabola opens upward.

- Type: parabola.
- Vertex: $(0, 0)$.
- Focus: $(0, p) = \left(0, \frac{3}{2}\right)$.
- Directrix: $y = -p = -\frac{3}{2}$.

![Parabola x^2 = 6y opening upward with vertex at the origin, focus at 0, 3/2, and dashed directrix y = -3/2](/diagrams/calc2-ik22-cp-04a-q09-fig1.svg)