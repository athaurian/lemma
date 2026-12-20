---
id: "calc2-ik22-cp-04a-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q15.py"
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

$$9x^{2} - 18x + 4y^{2} = 27$$

## Hint

Complete the square in $x$, then divide to reach standard form.

## Solution

Complete the square in $x$:

$$9x^{2} - 18x = 9(x - 1)^{2} - 9,$$

so

$$9(x - 1)^{2} + 4y^{2} = 36 \implies \frac{(x - 1)^{2}}{4} + \frac{y^{2}}{9} = 1.$$

The larger denominator is under $y^{2}$, so this is an ellipse with a vertical major axis and center $(1, 0)$, with $a^{2} = 9$ and $b^{2} = 4$. Then

$$c^{2} = a^{2} - b^{2} = 9 - 4 = 5, \qquad c = \sqrt{5}.$$

- Type: ellipse.
- Vertices (major axis): $(1, \pm 3)$.
- Foci: $(1, \pm \sqrt{5})$.
- Co-vertices (minor axis): $(-1, 0)$ and $(3, 0)$.

![Ellipse 9x^2 - 18x + 4y^2 = 27 centered at 1, 0 with vertices at 1, +/-3 and foci at 1, +/-sqrt 5](/diagrams/calc2-ik22-cp-04a-q15-fig1.svg)