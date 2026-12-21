---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 9
question_label: "7.5 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–12, show that $A$ is unitary, and find $A^{-1}$.
$$A = \begin{bmatrix} \frac{3}{5} & \frac{4}{5}i \\[2pt] -\frac{4}{5} & \frac{3}{5}i \end{bmatrix}$$

## Hint

Compute $AA^{*}$ and use the fact that a unitary matrix satisfies $A^{-1} = A^{*}$.

## Solution

The conjugate transpose is
$$A^{*} = \begin{bmatrix} \frac{3}{5} & -\frac{4}{5} \\[2pt] -\frac{4}{5}i & -\frac{3}{5}i \end{bmatrix}.$$
Multiplying,
$$AA^{*} = \begin{bmatrix} \frac{9}{25}+\frac{16}{25} & -\frac{12}{25}i+\frac{12}{25}i \\[2pt] \frac{12}{25}i-\frac{12}{25}i & \frac{16}{25}+\frac{9}{25} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$
so $A$ is unitary. Hence
$$A^{-1} = A^{*} = \begin{bmatrix} \frac{3}{5} & -\frac{4}{5} \\[2pt] -\frac{4}{5}i & -\frac{3}{5}i \end{bmatrix}.$$
