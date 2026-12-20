---
id: "alin-quiz-02-2023-q33"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 33
question_label: "33"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A) = 1$'
  - key: 'b'
    text: '$adj(A) = A^{-1} adj(A^{-1})$'
  - key: 'c'
    text: '$A$ adalah matriks ortogonal'
  - key: 'd'
    text: '$adj(A) = A\, adj(A)$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
  - "Ambiguous item: option b is also false for this A (both b and d amount to adj(A) = I), but the printed key is d."
---

## Problem

Definisikan $A = \begin{pmatrix} \cos(x) & \sin(x) \\ -\sin(x) & \cos(x) \end{pmatrix}$. Manakah pernyataan di bawah ini yang tidak benar

a. $\det(A) = 1$

b. $adj(A) = A^{-1} adj(A^{-1})$

c. $A$ adalah matriks ortogonal

d. $adj(A) = A\, adj(A)$

## Hint

Compute $\det(A)$ first. For a $2 \times 2$ matrix with determinant $1$, $adj(A) = A^{-1}$, and $adj(A^{-1}) = A$.

## Solution

$\det(A) = \cos^2 x + \sin^2 x = 1$ (a true), and $A^T A = I$ makes $A$ orthogonal (c true).

Since $\det(A) = 1$, $adj(A) = A^{-1}$, and since $\det(A^{-1}) = 1$, $adj(A^{-1}) = A$. Then:

- b becomes $A^{-1} = A^{-1}A = I$,
- d becomes $A^{-1} = A A^{-1} = I$.

Both b and d are false unless $x = 0$; the keyed "tidak benar" statement is d.

## Rubric Notes

Moodle review: Question 33, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $adj(A) = A\, adj(A)$