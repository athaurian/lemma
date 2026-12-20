---
id: "calc2-ik22-cp-04a-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q03.py"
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

$$10x^{2} - 25y^{2} = 100$$

## Hint

Divide by $100$. The two denominators have opposite signs, which makes the curve a hyperbola.

## Solution

Divide both sides by $100$:

$$\frac{x^{2}}{10} - \frac{y^{2}}{4} = 1.$$

The denominators have opposite signs, so this is a hyperbola with a horizontal transverse axis, $a^{2} = 10$ and $b^{2} = 4$. Then

$$c^{2} = a^{2} + b^{2} = 10 + 4 = 14, \qquad c = \sqrt{14}.$$

The asymptotes of $\frac{x^{2}}{a^{2}} - \frac{y^{2}}{b^{2}} = 1$ are $y = \pm \frac{b}{a}x$, so here

$$y = \pm \frac{2}{\sqrt{10}}x = \pm \frac{\sqrt{10}}{5}x.$$

- Type: hyperbola.
- Vertices: $(\pm \sqrt{10}, 0)$.
- Foci: $(\pm \sqrt{14}, 0)$.
- Asymptotes: $y = \pm \frac{\sqrt{10}}{5}x$.

![Hyperbola 10x^2 - 25y^2 = 100 with vertices at +/-sqrt 10, 0, foci at +/-sqrt 14, 0, and dashed asymptotes through the origin](/diagrams/calc2-ik22-cp-04a-q03-fig1.svg)