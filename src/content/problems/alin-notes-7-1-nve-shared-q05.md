---
id: "alin-notes-7-1-nve-shared-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 5
question_label: "7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

7. Diketahui bahwa $A$ tidak mempunyai inverse. Bagaimana nilai-nilai eigen dari $A$?

Versi lain:

7. $A$ tidak mempunyai inverse, tunjukkan bahwa salah satu nilai eigen dari $A$ adalah $0$

## Hint

A matrix without an inverse has a nontrivial null space. Use a nonzero solution of $Ax = 0$.

## Solution

Since $A$ has no inverse, $A$ is singular and the system $Ax = 0$ has infinitely many solutions, in particular a nonzero solution $v$.

Then

$$Av = 0 = 0 \cdot v,$$

so $v$ is an eigenvector with eigenvalue $0$. Therefore at least one eigenvalue of $A$ is $0$.

The other eigenvalues need not be zero: $A = \begin{bmatrix} 3 & 0 \\ 0 & 0 \end{bmatrix}$ is singular and has eigenvalues $3$ and $0$. So the correct conclusion is that $0$ is one of the eigenvalues (equivalently, $\det(A) = 0$), not that every eigenvalue is $0$.
