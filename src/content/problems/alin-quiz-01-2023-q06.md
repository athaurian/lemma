---
id: "alin-quiz-01-2023-q06"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 6
question_label: "6"
points: 1
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A - B = O$ maka $A = B$'
  - key: 'b'
    text: '$kA = kB$ maka $A = B$'
  - key: 'c'
    text: '$(A)_{ij} = (B)_{ij}$ untuk $i = 1,2,\ldots,n$ dan $j = 1,2,\ldots,m$'
  - key: 'd'
    text: '$A + B = 2A$, maka $A = B$'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Diberikan dua matriks berordo sama $n \times m$, maka pernyataan yang bisa SALAH adalah

a. $A - B = O$ maka $A = B$

b. $kA = kB$ maka $A = B$

c. $(A)_{ij} = (B)_{ij}$ untuk $i = 1,2,\ldots,n$ dan $j = 1,2,\ldots,m$

d. $A + B = 2A$, maka $A = B$

## Hint

Which matrix operation can destroy information? Think about what happens when a scalar is zero.

## Solution

Option b can fail: with $k = 0$ and any two different matrices $A \neq B$ of the same order, $kA = kB = O$, yet $A \neq B$.

The others are valid implications:

- a: $A - B = O$ means every entry of $A - B$ is zero, so $A = B$.
- c: equal entries for every $i, j$ is the definition of $A = B$.
- d: $A + B = 2A$ gives $B = A$.

## Rubric Notes

Moodle review: Question 6, Incorrect, Mark 0.00 out of 1.00 (selected answer: $(A)_{ij} = (B)_{ij}$ untuk $i = 1,2,\ldots,n$ dan $j = 1,2,\ldots,m$).

Official answer (verbatim): $kA = kB$ maka $A = B$.
