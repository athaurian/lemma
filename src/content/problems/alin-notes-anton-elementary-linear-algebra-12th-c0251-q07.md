---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 7
question_label: "4.4 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Show that the vectors $\mathbf{v}_1 = (1, 2, 3, 4)$, $\mathbf{v}_2 = (0, 1, 0, -1)$, and $\mathbf{v}_3 = (1, 3, 3, 3)$ form a linearly dependent set in $\mathbb{R}^4$.

b. Express each vector in part (a) as a linear combination of the other two.

## Hint

Compare the components of $\mathbf{v}_1 + \mathbf{v}_2$ with those of $\mathbf{v}_3$.

## Solution

**a.** Adding the first two vectors,
$$\mathbf{v}_1 + \mathbf{v}_2 = (1, 2, 3, 4) + (0, 1, 0, -1) = (1, 3, 3, 3) = \mathbf{v}_3,$$
so $\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$ is a nontrivial linear combination equal to the zero vector. The set is linearly dependent.

**b.** The same relation gives
$$\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{v}_1 = \mathbf{v}_3 - \mathbf{v}_2, \qquad \mathbf{v}_2 = \mathbf{v}_3 - \mathbf{v}_1.$$
