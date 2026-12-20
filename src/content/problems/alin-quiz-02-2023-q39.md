---
id: "alin-quiz-02-2023-q39"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 39
question_label: "39"
points: 1
language: "id"
topics:
  - "determinants"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$adj(A) = det(a) A^{-1}$'
  - key: 'b'
    text: '$det(A) \neq 0$'
  - key: 'c'
    text: '$EBT(A)$ memiliki $n - 1$ buah 1 utama'
  - key: 'd'
    text: '$A$ ekuivalen dengan suatu matriks yang memiliki baris nol'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Jika $A = [a_{ij}]$ berordo $3 \times 3$ dengan $a_{ij} = i j^2$, maka

a. $adj(A) = det(a) A^{-1}$

b. $det(A) \neq 0$

c. $EBT(A)$ memiliki $n - 1$ buah 1 utama

d. $A$ ekuivalen dengan suatu matriks yang memiliki baris nol

## Hint

Each row of $A$ is a multiple of the first row. What is the rank?

## Solution

Row $i$ is $i \cdot (1, 4, 9)$, so $A = u v^T$ with $u = (1, 2, 3)^T$ and $v = (1, 4, 9)^T$. Hence $\operatorname{rank}(A) = 1$, $\det(A) = 0$ and its reduced row echelon form has a single leading one and two zero rows.

Therefore b is false, c is false (there is $1$ leading one, not $n - 1 = 2$), and a fails because $A$ has no inverse ($adj(A) = O$ and $\det(a) = \det(A) = 0$). Option d is correct: $A$ is row equivalent to a matrix with zero rows.

## Rubric Notes

Moodle review: Question 39, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $A$ ekuivalen dengan suatu matriks yang memiliki baris nol