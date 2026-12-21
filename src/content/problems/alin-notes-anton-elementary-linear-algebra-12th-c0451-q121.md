---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 121
question_label: "8.2 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, use matrix inversion to confirm the stated result in $\mathbb{R}^{2}$.

a. The inverse transformation for a reflection about $y = x$ is a reflection about $y = x$.

b. The inverse transformation for a rotation about the origin is a rotation about the origin.

## Hint

Write the standard matrices and invert them.

## Solution

**a.** The reflection about $y = x$ has matrix $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Since $A^{2} = I$, $A^{-1} = A$, which is again the reflection about $y = x$.

**b.** A rotation through $\theta$ has matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ with determinant $1$. Its inverse is
$$R_\theta^{-1} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} = R_{-\theta},$$
the rotation through $-\theta$ about the origin.
