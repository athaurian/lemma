---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

If multiplication by $A$ rotates a vector $\mathbf{x}$ in the $xy$-plane through an angle $\theta$, what is the effect of multiplying $\mathbf{x}$ by $A^T$? Explain your reasoning.

## Hint

For a rotation matrix, $A^T = A^{-1}$.

## Solution

$A$ is the rotation matrix $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, which is orthogonal, so $A^T = A^{-1}$. The inverse of a rotation through $\theta$ is the rotation through $-\theta$, so multiplying by $A^T$ rotates $\mathbf{x}$ clockwise through $\theta$, that is, through the angle $-\theta$. Concretely,
$$A^T = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix} = R_{-\theta}.$$
