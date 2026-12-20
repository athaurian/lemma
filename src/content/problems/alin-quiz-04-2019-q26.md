---
id: "alin-quiz-04-2019-q26"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 26
question_label: "26"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ ekuivalen baris dengan $B$, maka $A$ dan $B$ mempunyai nilai eigen yang sama.

## Hint

Row operations preserve the solution set of $A\mathbf{x} = 0$, not the eigenvalues. Try scaling a row.

## Solution

The statement is **False**. For

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix},$$

$B$ is obtained from $A$ by multiplying the first row by $2$, so $A$ and $B$ are row equivalent. But the eigenvalues of $A$ are $1, 1$, while those of $B$ are $2, 1$. Row operations change eigenvalues in general.