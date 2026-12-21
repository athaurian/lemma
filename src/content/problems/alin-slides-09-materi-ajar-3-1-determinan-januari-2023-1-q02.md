---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 2
question_label: "Latihan 1: Menghitung determinan"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 1: Menghitung determinan

Marilah kita menghitung determinan matriks berikut ini

$$A = \begin{pmatrix} 3 & 1 \\ 4 & -2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}, \qquad C = \begin{pmatrix} 2 & 1 & 3 \\ 3 & 1 & 2 \end{pmatrix}$$

$$D = \begin{pmatrix} 3 & 2 & 2 \\ 1 & 2 & 3 \\ 4 & 4 & 5 \end{pmatrix}, \qquad E = \begin{pmatrix} 1 & 5 & 0 \\ 2 & 4 & -1 \\ 20 & 40 & -10 \end{pmatrix}$$

## Hint

A determinant is defined only for a square matrix. For $2 \times 2$ use $ad - bc$. For $3 \times 3$ use Sarrus or a cofactor expansion along a row or column.

## Solution

- $A$ is $2 \times 2$: $\det(A) = 3 \cdot (-2) - 1 \cdot 4 = -6 - 4 = -10$.
- $B$ is $2 \times 2$: $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 4 - 4 = 0$.
- $C$ is $2 \times 3$, not square, so $\det(C)$ is not defined.

For $D$, expanding along the first row:

$$\det(D) = 3(2 \cdot 5 - 3 \cdot 4) - 2(1 \cdot 5 - 3 \cdot 4) + 2(1 \cdot 4 - 2 \cdot 4) = 3(-2) - 2(-7) + 2(-4) = -6 + 14 - 8 = 0.$$

For $E$, expanding along the first row:

$$\det(E) = 1(4 \cdot (-10) - (-1) \cdot 40) - 5(2 \cdot (-10) - (-1) \cdot 20) + 0 = 1(0) - 5(0) + 0 = 0.$$

This matches the slide's answer key: $\det(A) = -10$, $\det(B) = 0$, $\det(C)$ tidak didefinisikan, $\det(D) = 0$, $\det(E) = 0$.
