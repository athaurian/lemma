---
id: "alin-quiz-02-2023-q02"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det((A+B)^2) = \det(A^2 + 2AB + B^2)$'
  - key: 'b'
    text: '$\det((AB)^T) = \det(AB)$'
  - key: 'c'
    text: '$\det((A^{-1}B)(B^{-1}A)) = \det(AB)$'
  - key: 'd'
    text: '$\det(AB) = \det(BA)$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Ambiguous item: option a is also false in general, but the printed key is c."
---

## Problem

Diberikan matriks $A$ dan $B$ yang berukuran $n \times n$. Berikut ini yang salah adalah

a. $\det((A+B)^2) = \det(A^2 + 2AB + B^2)$

b. $\det((AB)^T) = \det(AB)$

c. $\det((A^{-1}B)(B^{-1}A)) = \det(AB)$

d. $\det(AB) = \det(BA)$

## Hint

Simplify the matrix product inside option c before taking determinants. For a, remember the correct expansion of $(A+B)^2$.

## Solution

The keyed answer is c. Indeed

$$(A^{-1}B)(B^{-1}A) = A^{-1}(B B^{-1})A = A^{-1}A = I,$$

so $\det((A^{-1}B)(B^{-1}A)) = \det(I) = 1$, while $\det(AB)$ is not forced to be 1: with $A = 2I$ and $B = I$ we get $\det(AB) = 2^n$.

Options b and d are true: transposition preserves the determinant and $\det(AB) = \det(A)\det(B) = \det(BA)$.

Option a is not an identity in general either, since $(A+B)^2 = A^2 + AB + BA + B^2$ and $AB + BA \neq 2AB$ unless $A$ and $B$ commute. For $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ the left side has determinant $1$ and the right side $0$. The printed key nonetheless marks c.

## Rubric Notes

Moodle review: Question 2, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $\det((A^{-1}B)(B^{-1}A)) = \det(AB)$