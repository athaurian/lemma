---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 14
question_label: "6"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

6. Diketahui $A$ mempunyai nilai eigen $0$. Apa kesimpulanmu?

## Hint

$Av = 0v$ for a nonzero $v$. What does a nontrivial null space imply about $A$?

## Solution

Let $v \neq 0$ satisfy $Av = 0v = 0$. Then $v$ is a nontrivial solution of $Ax = 0$, so:

- $\operatorname{Null}(A) \neq \{0\}$.
- $A$ is singular, that is, $A^{-1}$ does not exist, and $\det(A) = 0$.
- The columns of $A$ are linearly dependent and $\operatorname{rank}(A) < n$.

The handwritten answer on the slide says: "$A\vec{v} = 0\vec{v}$ untuk suatu vektor $v \neq 0$. $v$ solusi tidak trivial dari $A\vec{x} = 0$. Jadi $A^{-1}$ tidak ada."

The converse also holds: if $A$ is singular, $Ax = 0$ has a nonzero solution $v$, and $Av = 0 = 0v$, so $0$ is an eigenvalue.

Having eigenvalue $0$ does not mean that every eigenvalue is $0$, nor that $A$ is the zero matrix. For example $A = \begin{bmatrix} 3 & 0 \\ 0 & 0 \end{bmatrix}$ has eigenvalues $3$ and $0$.
