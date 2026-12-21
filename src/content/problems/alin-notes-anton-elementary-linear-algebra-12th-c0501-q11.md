---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^2 \to R^2$ is the rotation about the origin through an angle of $45^\circ$, $B$ is the standard basis, and $B' = \{v_1, v_2\}$, where

$$v_1 = \left( \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}} \right), \quad v_2 = \left( -\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}} \right).$$

## Hint

Write $[T]_B$ as the standard rotation matrix, note that $P_{B' \to B}$ is orthogonal, and conjugate.

## Solution

The standard matrix is the rotation matrix

$$[T]_B = \begin{bmatrix} \cos 45^\circ & -\sin 45^\circ \\ \sin 45^\circ & \cos 45^\circ \end{bmatrix} = \begin{bmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{bmatrix}.$$

Because $P = P_{B' \to B} = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$ is orthogonal, $P^{-1} = P^{T}$, and since $T$ is itself a rotation through $45^\circ$, it commutes with $P$ (a rotation through $45^\circ$). Hence

$$[T]_{B'} = P^{-1}[T]_B P = [T]_B = \begin{bmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{bmatrix}.$$
