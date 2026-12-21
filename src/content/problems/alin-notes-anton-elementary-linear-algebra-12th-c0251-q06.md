---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 6
question_label: "4.4 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Show that the three vectors $\mathbf{v}_1 = (0, 3, 1, -1)$, $\mathbf{v}_2 = (6, 0, 5, 1)$, and $\mathbf{v}_3 = (4, -7, 1, 3)$ form a linearly dependent set in $\mathbb{R}^4$.

b. Express each vector in part (a) as a linear combination of the other two.

## Hint

Look for scalars $c_1, c_2, c_3$, not all zero, with $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$.

## Solution

**a.** Observe that
$$7\mathbf{v}_1 - 2\mathbf{v}_2 + 3\mathbf{v}_3 = (0, 21, 7, -7) - (12, 0, 10, 2) + (12, -21, 3, 9) = (0, 0, 0, 0).$$
This is a nontrivial linear combination equal to the zero vector, so the set is linearly dependent.

**b.** Solving the relation $7\mathbf{v}_1 - 2\mathbf{v}_2 + 3\mathbf{v}_3 = \mathbf{0}$ for each vector gives
$$\mathbf{v}_1 = \tfrac{2}{7}\mathbf{v}_2 - \tfrac{3}{7}\mathbf{v}_3, \qquad \mathbf{v}_2 = \tfrac{7}{2}\mathbf{v}_1 + \tfrac{3}{2}\mathbf{v}_3, \qquad \mathbf{v}_3 = -\tfrac{7}{3}\mathbf{v}_1 + \tfrac{2}{3}\mathbf{v}_2.$$
