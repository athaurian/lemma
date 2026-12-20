---
id: "calc2-ik22-cp-04a-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q07.py"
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

$$-\frac{x^{2}}{9} + \frac{y^{2}}{4} = 1$$

## Hint

Rewrite the equation with the positive term first, then read which axis is transverse.

## Solution

Rewrite the equation:

$$\frac{y^{2}}{4} - \frac{x^{2}}{9} = 1.$$

The denominators have opposite signs and the positive one is under $y^{2}$, so this is a hyperbola with a vertical transverse axis, $a^{2} = 4$ and $b^{2} = 9$. Then

$$c^{2} = a^{2} + b^{2} = 4 + 9 = 13, \qquad c = \sqrt{13}.$$

For $\frac{y^{2}}{a^{2}} - \frac{x^{2}}{b^{2}} = 1$ the asymptotes are $y = \pm \frac{a}{b}x$:

$$y = \pm \frac{2}{3}x.$$

- Type: hyperbola.
- Vertices: $(0, \pm 2)$.
- Foci: $(0, \pm \sqrt{13})$.
- Asymptotes: $y = \pm \frac{2}{3}x$.

![Hyperbola -x^2/9 + y^2/4 = 1 with vertices at 0, +/-2, foci at 0, +/-sqrt 13, and dashed asymptotes y = +/-2x/3](/diagrams/calc2-ik22-cp-04a-q07-fig1.svg)