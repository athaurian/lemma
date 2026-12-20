---
id: "alin-quiz-02-2023-q26"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diberikan $A$ dan $B$ adalah matriks persegi. Jika $AB = O$ (matriks nol) maka $\det(A) = 0$ atau $\det(B) = 0$.

True

False

## Hint

Take determinants of both sides of $AB = O$, or prove the contrapositive: if both determinants are nonzero, then $AB \neq O$.

## Solution

The statement is True. Since $\det(AB) = \det(A)\det(B) = \det(O) = 0$ and the real numbers have no zero divisors, at least one of $\det(A)$, $\det(B)$ is zero.

Equivalently, by contraposition: if $\det(A) \neq 0$ and $\det(B) \neq 0$, then $A$ and $B$ are invertible, so $AB$ is invertible and $AB \neq O$.

## Rubric Notes

Moodle review: Question 26, Incorrect, Mark 0.00 out of 1.00 (selected answer: False).

Lecturer note (verbatim): Lebih mudah membuktikan kontraposisinya.

Formula shown in the page (verbatim): If $det(A) \neq 0$ and $det(B) = 0$ then $AB \neq 0$.

Official answer (verbatim): True.