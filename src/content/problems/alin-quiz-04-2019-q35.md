---
id: "alin-quiz-04-2019-q35"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 35
question_label: "35"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks $A_{5 \times 5}$ memiliki 2 nilai eigen yang berbeda: $k$ dan $l$. $\mathrm{Dim}(E_k) = 1$ dan $\mathrm{dim}(E_l) = 4$, maka $A$ dapat didiagonalkan.

## Hint

Add the dimensions of the eigenspaces.

## Solution

The statement is **True**. Eigenspaces for distinct eigenvalues intersect only in $\{\mathbf{0}\}$, so eigenvectors taken from different eigenspaces are linearly independent. The total number of independent eigenvectors is

$$\dim E_k + \dim E_l = 1 + 4 = 5,$$

which equals the size of $A$. Hence $A$ has an eigenbasis and is diagonalizable. Equivalently, the sum of the geometric multiplicities equals $n = 5$.