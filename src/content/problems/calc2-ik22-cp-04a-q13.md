---
id: "calc2-ik22-cp-04a-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q13.py"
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

$$\frac{x^{2}}{2} + \frac{y^{2}}{4} = 1$$

## Hint

Both denominators are positive. The larger one is under $y^{2}$, so the major axis is vertical.

## Solution

The equation is in the form $\frac{x^{2}}{b^{2}} + \frac{y^{2}}{a^{2}} = 1$ with $a^{2} = 4$ under $y^{2}$ and $b^{2} = 2$ under $x^{2}$. The larger denominator is under $y^{2}$, so this is an ellipse with a vertical major axis. Then

$$c^{2} = a^{2} - b^{2} = 4 - 2 = 2, \qquad c = \sqrt{2}.$$

- Type: ellipse.
- Vertices (major axis): $(0, \pm 2)$.
- Foci: $(0, \pm \sqrt{2})$.
- Co-vertices (minor axis): $(\pm \sqrt{2}, 0)$.

![Ellipse x^2/2 + y^2/4 = 1 with vertices on the y-axis at 0, +/-2 and foci at 0, +/-sqrt 2](/diagrams/calc2-ik22-cp-04a-q13-fig1.svg)