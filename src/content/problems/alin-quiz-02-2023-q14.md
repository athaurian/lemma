---
id: "alin-quiz-02-2023-q14"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 14
question_label: "14"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A) = -3$'
  - key: 'b'
    text: '$\det(A) = 0$'
  - key: 'c'
    text: '$\det(A) = 3$'
  - key: 'd'
    text: '$\det(A) = 1$'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diberikan matriks $A = \begin{pmatrix} 0 & 0 & 0 & -1 \\ 0 & 3 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$ maka

a. $\det(A) = -3$

b. $\det(A) = 0$

c. $\det(A) = 3$

d. $\det(A) = 1$

## Hint

Expand along a row or column with a single nonzero entry, such as the fourth row.

## Solution

Expand along the fourth row, which has the single entry $1$ in column 1:

$$\det(A) = (-1)^{4+1} \cdot 1 \cdot \det \begin{pmatrix} 0 & 0 & -1 \\ 3 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} = -(-3) = 3,$$

because the $3 \times 3$ minor equals $-1 \cdot \det \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} = -3$. Hence c.

## Rubric Notes

Moodle review: Question 14, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $\det(A) = 3$