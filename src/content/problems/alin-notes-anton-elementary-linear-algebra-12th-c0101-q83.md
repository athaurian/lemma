---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A : R^2 \to R^2$ be multiplication by
$$A = \begin{bmatrix} \cos^2\theta - \sin^2\theta & -2\sin\theta\cos\theta \\ 2\sin\theta\cos\theta & \cos^2\theta - \sin^2\theta \end{bmatrix}.$$

(a) What is the geometric effect of applying this transformation to a vector $\mathbf{x}$ in $R^2$?
(b) Express the operator $T_A$ as a composition of two linear operators on $R^2$.

## Hint

Use the double-angle identities to recognize $A$ as a rotation matrix.

## Solution

(a) Since $\cos^2\theta - \sin^2\theta = \cos 2\theta$ and $2\sin\theta\cos\theta = \sin 2\theta$,
$$A = \begin{bmatrix} \cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta \end{bmatrix} = R_{2\theta},$$
so $T_A$ rotates each vector about the origin through the angle $2\theta$.

(b) $A = R_\theta R_\theta$, so $T_A$ is the composition of two rotations, each through the angle $\theta$:
$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$
