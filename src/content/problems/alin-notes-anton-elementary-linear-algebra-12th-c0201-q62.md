---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 62
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: true
---

## Problem

As shown in the accompanying figure, a force of 200 N is applied at an angle of $18^\circ$ to a point near the end of a monkey wrench. Find the scalar moment of the force about the center of the bolt. [Note: Treat the wrench as two-dimensional.]

![Monkey wrench with the bolt center 30 mm below the handle axis, a 200 N force applied 200 mm horizontally from the bolt center at 18 degrees from the perpendicular, with the 18 degree angle marked](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0201-q62-fig1.svg)

## Hint

Take the bolt center as origin. The moment is $|x F_y - y F_x|$, where $(x, y)$ is the point of application relative to the bolt and $\mathbf{F}$ is resolved into components.

## Solution

Take the bolt center as the origin, with the handle along the horizontal and the handle axis 30 mm above the bolt. The force is applied at $(x, y) = (0.2, 0.03)$ m, and $200$ N at $18^\circ$ from the vertical has components
$$\mathbf{F} = 200(\sin 18^\circ, \cos 18^\circ) \approx (61.80, 190.21) \text{ N}.$$
The scalar moment is
$$|\tau| = |x F_y - y F_x| = |0.2(190.21) - 0.03(61.80)| \approx |38.04 - 1.85| \approx 36.2 \text{ N}\cdot\text{m}.$$
Equivalently, $|\tau| = 200(0.2\cos 18^\circ - 0.03\sin 18^\circ) \approx 36.2$ Nm.
