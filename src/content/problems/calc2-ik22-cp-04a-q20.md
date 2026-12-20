---
id: "calc2-ik22-cp-04a-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q20.py"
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

$$x^{2} = 4y - 2y^{2}$$

## Hint

Collect every term on one side and complete the square in $y$.

## Solution

Bring everything to the left:

$$x^{2} + 2y^{2} - 4y = 0.$$

Complete the square in $y$:

$$2(y^{2} - 2y) = 2\left((y - 1)^{2} - 1\right) = 2(y - 1)^{2} - 2,$$

so

$$x^{2} + 2(y - 1)^{2} = 2 \implies \frac{x^{2}}{2} + \frac{(y - 1)^{2}}{1} = 1.$$

Both denominators are positive and the larger one is under $x^{2}$, so this is an ellipse with a horizontal major axis and center $(0, 1)$, with $a^{2} = 2$ and $b^{2} = 1$. Then

$$c^{2} = a^{2} - b^{2} = 2 - 1 = 1, \qquad c = 1.$$

- Type: ellipse.
- Vertices (major axis): $(\pm \sqrt{2}, 1)$.
- Foci: $(\pm 1, 1)$.
- Co-vertices (minor axis): $(0, 0)$ and $(0, 2)$.

![Ellipse x^2 = 4y - 2y^2 centered at 0, 1 with vertices at +/-sqrt 2, 1 and foci at +/-1, 1](/diagrams/calc2-ik22-cp-04a-q20-fig1.svg)