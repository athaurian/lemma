---
id: "calc2-ik22-cp-04a-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q02.py"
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

$$4x^{2} + 25y^{2} = 100$$

## Hint

Divide by $100$ to reach $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$, then read the semi-axes from the denominators.

## Solution

Divide both sides by $100$:

$$\frac{x^{2}}{25} + \frac{y^{2}}{4} = 1.$$

Both denominators are positive and the larger one is under $x^{2}$, so this is an ellipse with a horizontal major axis, $a^{2} = 25$ and $b^{2} = 4$. Then

$$c^{2} = a^{2} - b^{2} = 25 - 4 = 21, \qquad c = \sqrt{21}.$$

- Type: ellipse.
- Vertices (major axis): $(\pm 5, 0)$.
- Foci: $(\pm \sqrt{21}, 0)$.
- Co-vertices (minor axis): $(0, \pm 2)$.

![Ellipse 4x^2 + 25y^2 = 100 with vertices at +/-5, 0 and foci at +/-sqrt 21, 0](/diagrams/calc2-ik22-cp-04a-q02-fig1.svg)