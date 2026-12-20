---
id: "alin-quiz-03-2024-q01"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 1
question_label: "1"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

$A$ matriks persegi dengan himpunan baris-baris dan himpunan kolom-kolomnya ortogonal, maka $A$ ortogonal.

Select one:

True

False

## Hint

An orthogonal matrix needs orthonormal columns, not merely orthogonal ones. What happens to a diagonal matrix with non-unit diagonal entries?

## Solution

The hypothesis says only that the rows are pairwise orthogonal and that the columns are pairwise orthogonal. Orthogonality of $A$ means $A^T A = I$, that is, the columns must be orthonormal, each of length $1$.

Counterexample: $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$. Its rows $(2,0)$ and $(0,3)$ are orthogonal, and its columns are the same two vectors, also orthogonal. But $A^T A = \begin{pmatrix} 4 & 0 \\ 0 & 9 \end{pmatrix} \neq I$, so $A$ is not orthogonal. The statement is False.

## Rubric Notes

Official answer (verbatim): False.