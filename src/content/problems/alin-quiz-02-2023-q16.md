---
id: "alin-quiz-02-2023-q16"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(\det(P))^2 = 1$'
  - key: 'b'
    text: '$P^{-1}$ orthogonal'
  - key: 'c'
    text: '$P$ adalah matriks elementer'
  - key: 'd'
    text: '$P^T$ orthogonal'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Berikut ini yang BUKAN sifat matriks orthogonal $P$, adalah

a. $(\det(P))^2 = 1$

b. $P^{-1}$ orthogonal

c. $P$ adalah matriks elementer

d. $P^T$ orthogonal

## Hint

An orthogonal matrix satisfies $P^T P = P P^T = I$. Is every matrix with that property obtained from $I$ by one row operation?

## Solution

For orthogonal $P$: $P^T P = I$ gives $\det(P)^2 = 1$ (a), $P^{-1} = P^T$ is again orthogonal (b), and $(P^T)^T P^T = P P^T = I$ makes $P^T$ orthogonal (d).

Option c is not a property: a rotation $P = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}$ with, say, $\theta = 30^\circ$ is orthogonal, but it is not $I$ after a single row operation. Hence c.

## Rubric Notes

Moodle review: Question 16, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $P$ adalah matriks elementer