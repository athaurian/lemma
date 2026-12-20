---
id: "alin-quiz-02-2023-q13"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 13
question_label: "13"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '0'
  - key: 'b'
    text: '4'
  - key: 'c'
    text: '9'
  - key: 'd'
    text: '16'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Diberikan matriks $A$ berordo $5 \times 5$ dengan semua entrinya adalah 2. Determinan dari matriks $(A - I)$ adalah

a. 0

b. 4

c. 9

d. 16

## Hint

Write $A = 2J$ with $J$ the all-ones matrix. The eigenvalues of $J$ are its row sum and zeros.

## Solution

$J$, the $5 \times 5$ matrix of ones, has eigenvalues $5$ (with eigenvector of ones) and $0$ (multiplicity 4). Hence $A - I = 2J - I$ has eigenvalues $2 \cdot 5 - 1 = 9$ and $2 \cdot 0 - 1 = -1$ four times, so

$$\det(A - I) = 9 \cdot (-1)^4 = 9,$$

option c.

## Rubric Notes

Moodle review: Question 13, Incorrect, Mark 0.00 out of 1.00 (selected answer: 16).

Official answer (verbatim): 9