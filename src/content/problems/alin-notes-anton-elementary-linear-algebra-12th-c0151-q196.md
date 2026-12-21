---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

44. In $R^3$ the orthogonal projections onto the $x$-axis, $y$-axis, and $z$-axis are

$$T_1(x, y, z) = (x, 0, 0), \quad T_2(x, y, z) = (0, y, 0), \quad T_3(x, y, z) = (0, 0, z),$$

respectively.

a. Show that if $T : R^3 \to R^3$ is an orthogonal projection onto one of the coordinate axes, then for every vector $\mathbf{x}$ in $R^3$, the vectors $T(\mathbf{x})$ and $\mathbf{x} - T(\mathbf{x})$ are orthogonal.

b. Make a sketch showing $\mathbf{x}$ and $\mathbf{x} - T(\mathbf{x})$ in the case where $T$ is the orthogonal projection onto the $x$-axis.

## Hint

For (a) compute the dot product in components. For (b), take $\mathbf{x} = (x, y, z)$ and note $T_1(\mathbf{x}) = (x, 0, 0)$ and $\mathbf{x} - T_1(\mathbf{x}) = (0, y, z)$.

## Solution

a. Consider $T_1$; the other cases are identical by symmetry. For $\mathbf{x} = (x, y, z)$,

$$T_1(\mathbf{x}) = (x, 0, 0), \qquad \mathbf{x} - T_1(\mathbf{x}) = (0, y, z),$$

and their dot product is $x \cdot 0 + 0 \cdot y + 0 \cdot z = 0$. Hence they are orthogonal.

b. Sketch: draw the $x$-axis and a vector $\mathbf{x}$ from the origin. Its projection $T_1(\mathbf{x})$ lies along the $x$-axis directly below the tip of $\mathbf{x}$, and $\mathbf{x} - T_1(\mathbf{x})$ is the vertical vector from that point up to the tip of $\mathbf{x}$. The two form the legs of a right triangle with hypotenuse $\mathbf{x}$.
