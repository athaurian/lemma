---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 15
question_label: "4.4 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

Are the vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$ in part (a) of the accompanying figure linearly independent? What about those in part (b)? Explain.

![Two cubes with vectors v1, v2, v3 drawn inside each](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0251-q15-fig1.svg)

## Hint

Three vectors in $\mathbb{R}^3$ are linearly dependent exactly when they are coplanar once their initial points are placed at the origin.

## Solution

Three vectors in $\mathbb{R}^3$ are linearly dependent if and only if they lie in a common plane when drawn with a common initial point, since that plane condition means one of them is a combination of the other two.

In part (a) the three arrows point in three genuinely different directions and no single plane contains all of them, so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent.

In part (b) the three arrows are all parallel to one and the same plane (the plane of the front face of the cube), so the vectors are linearly dependent.
