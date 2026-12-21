---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 3
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 2: SPL homogen dengan $A_{n\times n}\mathbf{x} = 0$

1. $A$ adalah matriks $n\times n$ dan spl $A\mathbf{x} = 0$ mempunyai penyelesaian trivial saja. Apa kesimpulanmu tentang $A$?
2. $A$ adalah matriks $n\times n$ dan SPL $A\mathbf{x} = 0$ mempunyai penyelesaian TIDAK trivial. Apa kesimpulanmu tentang $A$ dan $\det(A)$?

## Hint

A homogeneous system always has the solution $x = 0$. The question is whether the null space contains anything else, and what that says about the columns of $A$.

## Solution

**1.** If $Ax = 0$ has only the trivial solution, then the null space of $A$ is $\{0\}$, so the columns of $A$ are linearly independent and $A$ is invertible. Equivalently, $\det(A) \neq 0$.

The printed answer lists: (a) $A$ mempunyai inverse, (b) $\det(A) \neq 0$.

**2.** If $Ax = 0$ has a nontrivial solution, then the null space of $A$ contains a nonzero vector, so the columns of $A$ are linearly dependent and $A$ is not invertible. Equivalently, $\det(A) = 0$.

The printed answer lists: (a) $A$ tidak mempunyai inverse, (b) $\det(A) = 0$.

Both parts are the same statement seen from two sides: for a square matrix $A$, the following are equivalent:

$$A \text{ invertible} \iff \det(A) \neq 0 \iff Ax = 0 \text{ has only the trivial solution.}$$

Moreover, a nontrivial solution of $Ax = 0$ is exactly an eigenvector of $A$ with eigenvalue $0$, which links this exercise to the next one.
