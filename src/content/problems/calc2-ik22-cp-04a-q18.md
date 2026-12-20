---
id: "calc2-ik22-cp-04a-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (CP04A)"
paper_slug: "calc2-ik22-cp-04a"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04a-q18.py"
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

$$4x^{2} - y^{2} - 24x - 4y + 28 = 0$$

## Hint

Group the $x$ terms and the $y$ terms, complete both squares, then divide.

## Solution

Group and complete the squares:

$$4(x^{2} - 6x) - (y^{2} + 4y) + 28 = 0$$

$$4\left((x - 3)^{2} - 9\right) - \left((y + 2)^{2} - 4\right) + 28 = 0$$

$$4(x - 3)^{2} - (y + 2)^{2} - 4 = 0$$

$$\frac{(x - 3)^{2}}{1} - \frac{(y + 2)^{2}}{4} = 1.$$

The denominators have opposite signs, so this is a hyperbola with a horizontal transverse axis and center $(3, -2)$, with $a^{2} = 1$ and $b^{2} = 4$. Then

$$c^{2} = a^{2} + b^{2} = 1 + 4 = 5, \qquad c = \sqrt{5}.$$

The asymptotes are $\frac{(x - 3)^{2}}{1} - \frac{(y + 2)^{2}}{4} = 0$, that is $(y + 2)^{2} = 4(x - 3)^{2}$:

$$y + 2 = \pm 2(x - 3).$$

- Type: hyperbola.
- Vertices: $(3 \pm 1, -2)$, that is $(4, -2)$ and $(2, -2)$.
- Foci: $(3 \pm \sqrt{5}, -2)$.
- Asymptotes: $y + 2 = \pm 2(x - 3)$.

![Hyperbola 4x^2 - y^2 - 24x - 4y + 28 = 0 centered at 3, -2 with vertices at 2, -2 and 4, -2, foci at 3 +/-sqrt 5, -2, and dashed asymptotes y + 2 = +/-2(x - 3)](/diagrams/calc2-ik22-cp-04a-q18-fig1.svg)