---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q109.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

29. Consider the regular hexagon shown in the accompanying figure.

a. What is the sum of the six radial vectors that run from the center to the vertices?

b. How is the sum affected if each radial vector is multiplied by $\frac{1}{2}$?

c. What is the sum of the five radial vectors that remain if $\mathbf{a}$ is removed?

d. Discuss some variations and generalizations of the result in part (c).

## Hint

In a regular hexagon, the radial vectors to opposite vertices are negatives of one another.

## Solution

Label the radial vectors to the six vertices $\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{d}, \mathbf{e}, \mathbf{f}$ in order around the hexagon. Opposite vertices are symmetric about the center, so $\mathbf{a} = -\mathbf{d}$, $\mathbf{b} = -\mathbf{e}$, and $\mathbf{c} = -\mathbf{f}$.

a. $\mathbf{a} + \mathbf{b} + \mathbf{c} + \mathbf{d} + \mathbf{e} + \mathbf{f} = (\mathbf{a} + \mathbf{d}) + (\mathbf{b} + \mathbf{e}) + (\mathbf{c} + \mathbf{f}) = \mathbf{0}$.

b. Every vector is scaled by the same factor, so the sum is scaled by $\frac{1}{2}$ as well. It remains $\mathbf{0}$.

c. Removing $\mathbf{a}$ leaves $\mathbf{b} + \mathbf{c} + \mathbf{d} + \mathbf{e} + \mathbf{f} = -\mathbf{a} = \mathbf{d}$, the radial vector to the vertex opposite $\mathbf{a}$.

d. More generally, for a regular $2m$-gon the radial vectors cancel in opposite pairs, so the sum is $\mathbf{0}$, and after removing one vector the sum equals its negative, the vector to the opposite vertex. The same cancellation holds for any centrally symmetric set of vectors, and the result for an odd number of sides can be obtained by adding one extra vector to a symmetric even configuration.
