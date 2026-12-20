---
id: "alin-quiz-02-2023-q38"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 38
question_label: "38"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Semua pilihan lainnya salah'
  - key: 'b'
    text: '$det(A) = det(B)$'
  - key: 'c'
    text: '$(AB)^{-1} = A^{-1}B^{-1}$'
  - key: 'd'
    text: '$A = B$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

$A$ dan $B$ berordo $n \times n$. Jika $AB$ memiliki invers dan $(A + B)^2 = A^2 + 2AB + B^2$, maka

a. Semua pilihan lainnya salah

b. $det(A) = det(B)$

c. $(AB)^{-1} = A^{-1}B^{-1}$

d. $A = B$

## Hint

Expand $(A+B)^2$ and compare with the right-hand side to get a commutation relation.

## Solution

Expanding, $(A+B)^2 = A^2 + AB + BA + B^2$, so the hypothesis forces $AB + BA = 2AB$, i.e. $AB = BA$.

Since $AB$ is invertible, $A$ and $B$ are invertible too. For commuting invertible matrices,

$$(AB)^{-1} = B^{-1}A^{-1} = A^{-1}B^{-1},$$

which is option c. Options b and d do not follow: $A = 2I$ and $B = I$ satisfy the hypothesis with $A \neq B$ and $\det(A) \neq \det(B)$.

## Rubric Notes

Moodle review: Question 38, Incorrect, Mark 0.00 out of 1.00 (selected answer: $A = B$).

Official answer (verbatim): $(AB)^{-1} = A^{-1}B^{-1}$