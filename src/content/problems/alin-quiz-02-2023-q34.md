---
id: "alin-quiz-02-2023-q34"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$det(A) = A\, adj(A)$'
  - key: 'b'
    text: '$det(A^n) = det(A)^n$'
  - key: 'c'
    text: 'Semua pilihan jawaban lainnya salah'
  - key: 'd'
    text: '$det(A A^T) = 0$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Misalkan $A = [a_{ij}]$ berordo $n \times n$ dengan $a_{ij} = 0$ untuk $i \neq j$ dan $a_{ii} = i$. Manakah pernyataan di bawah ini yang benar

a. $det(A) = A\, adj(A)$

b. $det(A^n) = det(A)^n$

c. Semua pilihan jawaban lainnya salah

d. $det(A A^T) = 0$

## Hint

$A$ is the diagonal matrix with entries $1, 2, \ldots, n$. Its determinant is the product of those entries.

## Solution

$A = \operatorname{diag}(1, 2, \ldots, n)$, so $\det(A) = n! \neq 0$.

- b is true for every square matrix: $\det(A^n) = \det(A)^n$ by multiplicativity.
- a is false: $A\, adj(A) = \det(A) I = n!\, I$, which is a matrix, not the scalar $n! = \det(A)$.
- d is false: $\det(A A^T) = \det(A)^2 = (n!)^2 \neq 0$.

Hence b.

## Rubric Notes

Moodle review: Question 34, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $det(A^n) = det(A)^n$