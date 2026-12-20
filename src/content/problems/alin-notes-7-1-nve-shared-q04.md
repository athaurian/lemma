---
id: "alin-notes-7-1-nve-shared-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 4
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

6. Diketahui $A$ mempunyai nilai eigen $0$. Apa kesimpulanmu?

## Hint

$Av = 0v$ for a nonzero $v$. What does a nontrivial null space imply about $A$?

## Solution

Let $v \neq 0$ satisfy $Av = 0v = 0$. Then $v$ is a nontrivial solution of $Ax = 0$, so $\operatorname{Null}(A) \neq \{0\}$ and:

- $A$ is not invertible (singular), and $\det(A) = 0$;
- the columns of $A$ are linearly dependent, and $\operatorname{rank}(A) < n$;
- $0$ is an eigenvalue of $A$.

The converse also holds: if $A$ is singular, then $Ax = 0$ has a nonzero solution $v$, and $Av = 0 = 0v$, so $0$ is an eigenvalue.

The eigenvalue $0$ does not mean that $A$ is the zero matrix or that $A$ has a zero row. For example $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ has eigenvalue $0$ but no zero row.
