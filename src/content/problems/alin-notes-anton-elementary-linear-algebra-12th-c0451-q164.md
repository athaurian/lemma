---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 164
question_label: "8.3 Exercise 9"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q164.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find an isomorphism between the vector space of all $3 \times 3$ symmetric matrices and $\mathbb{R}^{6}$.

b. Find two different isomorphisms between the vector space of all $2 \times 2$ matrices and $\mathbb{R}^{4}$.

## Hint

A symmetric matrix is determined by its six entries on and above the diagonal, and an isomorphism can be any coordinate assignment relative to a basis.

## Solution

**a.** The map
$$T(A) = (a_{11}, a_{22}, a_{33}, a_{12}, a_{13}, a_{23})$$
is linear and one-to-one (a symmetric matrix is determined by those entries), and both spaces have dimension $6$, so it is an isomorphism.

**b.** For example
$$T_1\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = (a, b, c, d) \quad \text{and} \quad T_2\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = (d, c, b, a).$$
Both are linear and invertible, hence both are isomorphisms, and they are different (for instance $T_1(E_{12}) = (0,1,0,0)$ while $T_2(E_{12}) = (0,0,1,0)$).
