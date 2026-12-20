---
id: "alin-quiz-04-2019-q23"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 23
question_label: "23"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The scanned page is cut off below the first option, so only True is visible. Every question in this quiz uses the same True/False format."
---

## Problem

Jika matriks dapat didiagonalkan, maka hasil diagonalisasinya tunggal.

## Hint

Think about the order of the diagonal entries.

## Solution

The statement is **False**. The diagonal matrix $D$ in $A = P D P^{-1}$ is determined only up to permutation of its diagonal entries. For

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix},$$

taking $P = I$ gives $D = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$, while taking $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ gives $D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$. Both are valid diagonalizations, so the result is not unique.