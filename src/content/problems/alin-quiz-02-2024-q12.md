---
id: "alin-quiz-02-2024-q12"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A^2) = 1$'
  - key: 'b'
    text: '$\det(A) - \det(A^{-1}) = 0$'
  - key: 'c'
    text: '$\det(A^T A) = 1$'
  - key: 'd'
    text: 'Semua jawaban lainnya BENAR'
  - key: 'e'
    text: '$\det(A^{-1}A^T) = 1$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Diberikan matriks orthogonal $A$ dimana $A^{-1} = A^T$, maka...

a. $\det(A^2) = 1$

b. $\det(A) - \det(A^{-1}) = 0$

c. $\det(A^T A) = 1$

d. Semua jawaban lainnya BENAR

e. $\det(A^{-1}A^T) = 1$

## Hint

From $A^T A = I$ take determinants to learn what $\det(A)$ can be.

## Solution

Since $A^T A = I$, $\det(A)^2 = 1$, so $\det(A) = \pm 1$. Then:
- a: $\det(A^2) = \det(A)^2 = 1$.
- b: $\det(A^{-1}) = 1/\det(A) = \det(A)$, so the difference is $0$.
- c: $\det(A^T A) = \det(I) = 1$.
- e: $A^{-1}A^T = A^T A^T = (A^T)^2 = A^{-2}$, and $\det(A^{-2}) = 1$.

All four hold, so d.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: Semua jawaban lainnya BENAR.
