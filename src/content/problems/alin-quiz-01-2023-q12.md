---
id: "alin-quiz-01-2023-q12"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 12
question_label: "12"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Semuanya bukan matriks ortogonal'
  - key: 'b'
    text: '$A$ dan $C$'
  - key: 'c'
    text: '$A$ dan $B$'
  - key: 'd'
    text: '$A$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 11)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan matriks berikut ini.

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \quad B = \begin{pmatrix} 12 & 0 \\ 0 & -4 \end{pmatrix} \quad C = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$$

Manakah yang merupakan matriks ortogonal?

a. Semuanya bukan matriks ortogonal

b. $A$ dan $C$

c. $A$ dan $B$

d. $A$

## Hint

A square matrix $M$ is orthogonal when $M^{T}M = I$, equivalently when its columns are orthonormal.

## Solution

- $A = I_{2}$ satisfies $A^{T}A = I$, so $A$ is orthogonal.
- $B = \operatorname{diag}(12, -4)$ has columns of length $12$ and $4$, not $1$, so it is not orthogonal.
- The columns of $C$ each have length $\sqrt{3}$, not $1$, so $C$ is not orthogonal.

Only $A$ qualifies, so the answer is d.

## Rubric Notes

Moodle review: Question 12, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $A$.
