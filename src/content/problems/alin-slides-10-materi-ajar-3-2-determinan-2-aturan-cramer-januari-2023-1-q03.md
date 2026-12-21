---
id: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan 2 dan Aturan Cramer (Materi Ajar 3_2, Januari 2023)"
paper_slug: "alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1"
question_number: 3
question_label: "Post-test"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-10-materi-ajar-3-2-determinan-2-aturan-cramer-januari-2023-1-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/10_Materi Ajar 3_2 Determinan 2 Aturan Cramer Januari 2023 (1).pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The Post-test slide asks for the determinants of six matrices A-F in one exercise, so they are kept as parts of a single entry."
---

## Problem

Post-test

Tentukan determinan matriks berikut ini.

$$A = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}, \qquad C = \begin{pmatrix} 1 & 0 \\ 2 & 0 \end{pmatrix}$$

$$D = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 2 & 3 \\ 0 & 0 & 10 \end{pmatrix}, \qquad E = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad F = \begin{pmatrix} 2 & 0 & 0 \\ 4 & 3 & 0 \\ 5 & 100 & 1 \end{pmatrix}$$

## Hint

For a $2 \times 2$ matrix use $ad - bc$. For the $3 \times 3$ matrices, check for zeros and triangular structure before expanding.

## Solution

For $2 \times 2$ matrices, $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$:

- $\det(A) = 1 \cdot 0 - 2 \cdot 0 = 0$ (the second row is zero).
- $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 0$ (the second row is twice the first).
- $\det(C) = 1 \cdot 0 - 0 \cdot 2 = 0$ (the second column is zero).

For the $3 \times 3$ matrices:

- $D$ is upper triangular, so $\det(D) = 1 \cdot 2 \cdot 10 = 20$.
- $E$ is diagonal, so $\det(E) = 4 \cdot 1 \cdot 2 = 8$.
- $F$ is lower triangular, so $\det(F) = 2 \cdot 3 \cdot 1 = 6$.
