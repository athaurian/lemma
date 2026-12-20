---
id: "alin-quiz-04-2019-q01"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 1
question_label: "1"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Setiap matriks diagonal $n \times n$ dapat didiagonalkan oleh matriks identitas berordo $n \times n$.

## Hint

Recall what it means for a matrix $P$ to diagonalize $A$: the conjugated product $P^{-1} A P$ must be diagonal.

## Solution

Let $D$ be a diagonal $n \times n$ matrix and take $P = I$, the $n \times n$ identity matrix. Then

$$P^{-1} D P = I^{-1} D I = D,$$

which is diagonal. So the identity matrix does diagonalize every diagonal matrix. Equivalently, the standard basis vectors are eigenvectors of $D$. The statement is true.