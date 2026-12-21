---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 126
question_label: "8.2 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A : \mathbb{R}^{4} \to \mathbb{R}^{2}$ be multiplication by the matrix
$$A = \begin{bmatrix} 1 & 0 & 2 & 5 \\ 3 & 4 & 1 & 3 \end{bmatrix}.$$
Find parametric equations for the set of vectors that map into the vector $(1,1)$, if any.

## Hint

Solve the linear system $A\mathbf{x} = (1,1)$ and express the solution with free parameters.

## Solution

Solve $x_1 + 2x_3 + 5x_4 = 1$ and $3x_1 + 4x_2 + x_3 + 3x_4 = 1$. Let $x_3 = s$ and $x_4 = t$. Then
$$x_1 = 1 - 2s - 5t, \qquad x_2 = \frac{-2 + 5s + 12t}{4}.$$
So the solution set is
$$(x_1, x_2, x_3, x_4) = \left(1-2s-5t,\ -\frac12+\frac54 s+3t,\ s,\ t\right), \qquad s, t \in \mathbb{R}.$$
It is nonempty (for example $s = t = 0$ gives $(1, -\frac12, 0, 0)$).
