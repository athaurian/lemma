---
id: "alin-quiz-02-2023-q04"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 4
question_label: "4"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "determinants"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A^{-1}A^T) = 1$'
  - key: 'b'
    text: '$\det(A) - \det(A^{-1}) = 0$'
  - key: 'c'
    text: 'Semua jawaban lainnya BENAR'
  - key: 'd'
    text: '$\det(A^T A) = 1$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Ambiguous item: options a, b and d are all true for an orthogonal A, but the printed key is a."
---

## Problem

Matriks $A$ dikatakan ortogonal jika $A^{-1} = A^T$. Jika $A$ ortogonal maka

a. $\det(A^{-1}A^T) = 1$

b. $\det(A) - \det(A^{-1}) = 0$

c. Semua jawaban lainnya BENAR

d. $\det(A^T A) = 1$

## Hint

From $A^{-1} = A^T$ you get $A^T A = I$ and $\det(A) = \pm 1$. Evaluate each determinant with those two facts.

## Solution

An orthogonal matrix satisfies $A^T A = A A^T = I$, hence $\det(A)^2 = 1$ and $\det(A) = \pm 1$.

- a: $\det(A^{-1}A^T) = \det(A^{-1})\det(A^T) = \frac{1}{\det(A)} \cdot \det(A) = 1$.
- b: $\det(A) - \det(A^{-1}) = \det(A) - \frac{1}{\det(A)} = 0$ because $\det(A) = \pm 1$.
- d: $\det(A^T A) = \det(I) = 1$.

So a, b and d all hold and the item is ambiguous; the printed key is a. (Option c would then also be true.)

## Rubric Notes

Moodle review: Question 4, Incorrect, Mark 0.00 out of 1.00 (selected answer: $\det(A^T A) = 1$).

Official answer (verbatim): $\det(A^{-1} A^T) = 1$