---
id: "calc2-ik22-cp-04a-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q04.py"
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

$$x^{2} - 4y^{2} = 8$$

## Hint

Divide by $8$ to get $1$ on the right, then read $a^{2}$ and $b^{2}$ from the denominators.

## Solution

Divide both sides by $8$:

$$\frac{x^{2}}{8} - \frac{y^{2}}{2} = 1.$$

The denominators have opposite signs, so this is a hyperbola with a horizontal transverse axis, $a^{2} = 8$ and $b^{2} = 2$. Then

$$c^{2} = a^{2} + b^{2} = 8 + 2 = 10, \qquad c = \sqrt{10}.$$

The asymptotes are $y = \pm \frac{b}{a}x$:

$$y = \pm \frac{\sqrt{2}}{2\sqrt{2}}x = \pm \frac{1}{2}x.$$

- Type: hyperbola.
- Vertices: $(\pm 2\sqrt{2}, 0)$.
- Foci: $(\pm \sqrt{10}, 0)$.
- Asymptotes: $y = \pm \frac{1}{2}x$.

![Hyperbola x^2 - 4y^2 = 8 with vertices at +/-2 sqrt 2, 0, foci at +/-sqrt 10, 0, and dashed asymptotes y = +/-x/2](/diagrams/calc2-ik22-cp-04a-q04-fig1.svg)