---
id: "alin-quiz-02-2023-q11"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A^{-1} + A^T) = 2$'
  - key: 'b'
    text: '$\det(A + A^T) = 1/2$'
  - key: 'c'
    text: '$\det(A^{-1} A^T) = 1$'
  - key: 'd'
    text: '$\det((A^{-1})^T) - \det((A^T)^{-1}) = 1$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diketahui bahwa $\det(A) = 1$ maka dapat disimpulkan

a. $\det(A^{-1} + A^T) = 2$

b. $\det(A + A^T) = 1/2$

c. $\det(A^{-1} A^T) = 1$

d. $\det((A^{-1})^T) - \det((A^T)^{-1}) = 1$

## Hint

Use $\det(A^{-1}) = 1/\det(A)$ and $\det(A^T) = \det(A)$. For the sums, test the simplest matrix with determinant 1.

## Solution

Since $\det(A) = 1$,

$$\det(A^{-1} A^T) = \det(A^{-1})\det(A^T) = \frac{1}{\det(A)} \cdot \det(A) = 1,$$

so c holds.

The others fail already for $A = I$ of order $n \ge 2$: $\det(I + I) = \det(2I) = 2^n \neq 2$ (a) and $\neq 1/2$ (b). For d, $(A^{-1})^T = (A^T)^{-1}$, so the two determinants are equal and the difference is $0$, not $1$.

## Rubric Notes

Moodle review: Question 11, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $\det(A^{-1} A^T) = 1$