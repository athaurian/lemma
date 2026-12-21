---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 3
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "linear-systems"
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2: SPL homogen dengan $A_{n\times n}x = 0$

1. $A$ adalah matriks $n\times n$ dan spl $Ax = 0$ mempunyai penyelesaian trivial saja. Apa kesimpulanmu tentang $A$?

2. $A$ adalah matriks $n\times n$ dan SPL $Ax = 0$ mempunyai penyelesaian TIDAK trivial. Apa kesimpulanmu tentang $A$ dan $\det(A)$?

## Hint

The homogeneous system $Ax = 0$ always has the trivial solution. Whether it has others depends on the invertibility of $A$.

## Solution

The system $Ax = 0$ is always consistent, since $x = 0$ solves it.

1. The only trivial solution means $\operatorname{Null}(A) = \{0\}$ and linearly independent columns, which means $A$ is invertible and $\det(A) \ne 0$. The slide states the same: $A$ mempunyai inverse and $\det(A) \ne 0$.

2. A nontrivial solution means $\operatorname{Null}(A)$ contains a nonzero vector and the columns are linearly dependent, which means $A$ has no inverse and $\det(A) = 0$. The slide states the same: $A$ tidak mempunyai inverse and $\det(A) = 0$.
