---
id: "alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.2 Determinan Aturan Cramer"
paper_slug: "alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1"
question_number: 3
question_label: "Post-test"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-2-determinan-aturan-cramer-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_2 Determinan Aturan Cramer-1.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Post-test

Tentukan determinan matriks berikut ini.

$$A = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}, \qquad C = \begin{pmatrix} 1 & 0 \\ 2 & 0 \end{pmatrix}$$

$$D = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 2 & 3 \\ 0 & 0 & 10 \end{pmatrix}, \qquad E = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad F = \begin{pmatrix} 2 & 0 & 0 \\ 4 & 3 & 0 \\ 5 & 100 & 1 \end{pmatrix}$$

## Hint

For $2 \times 2$ use $ad - bc$. Look for a zero row or column, proportional rows, or a triangular shape before expanding a $3 \times 3$.

## Solution

Two-by-two, $ad - bc$:

- $\det(A) = 1 \cdot 0 - 2 \cdot 0 = 0$ (second row is zero).
- $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 0$ (the second row is twice the first).
- $\det(C) = 1 \cdot 0 - 0 \cdot 2 = 0$ (second column is zero).

Three-by-three:

- $D$ is upper triangular: $\det(D) = 1 \cdot 2 \cdot 10 = 20$.
- $E$ is diagonal, so $\det(E) = 4 \cdot 1 \cdot 2 = 8$.
- $F$ is lower triangular: $\det(F) = 2 \cdot 3 \cdot 1 = 6$.
