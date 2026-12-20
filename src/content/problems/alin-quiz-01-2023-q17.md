---
id: "alin-quiz-01-2023-q17"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Baris-baris $[A \quad b]$ adalah kelipatan skalar baris-baris $[C \quad d]$'
  - key: 'b'
    text: '$[A \quad b]$ dan $[C \quad d]$ ekuivalen baris'
  - key: 'c'
    text: '$[A \quad b]$ dapat diperoleh dari $[C \quad d]$ dengan operasi baris elementer'
  - key: 'd'
    text: 'Bentuk eselon baris tereduksi dari $[A \quad b]$ dan $[C \quad d]$ sama'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 16)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 16)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Dua SPL $Ax = b$ ekuivalen dengan $Cx = d$, maka berikut ini yang bisa SALAH adalah

a. Baris-baris $[A \quad b]$ adalah kelipatan skalar baris-baris $[C \quad d]$

b. $[A \quad b]$ dan $[C \quad d]$ ekuivalen baris

c. $[A \quad b]$ dapat diperoleh dari $[C \quad d]$ dengan operasi baris elementer

d. Bentuk eselon baris tereduksi dari $[A \quad b]$ dan $[C \quad d]$ sama

## Hint

Equivalent SPLs have the same solution set. Are their augmented rows necessarily proportional?

## Solution

Equivalent SPLs have the same solution set. For augmented matrices this means they have the same reduced row echelon form (d), so each can be obtained from the other by elementary row operations (b, c).

Rows need not be scalar multiples of each other (a canfail). For example, the augmented matrices

$$\begin{pmatrix} 3 & 3 & 15 \\ 5 & 8 & 31 \end{pmatrix} \quad \text{dan} \quad \begin{pmatrix} 3 & 7 & 23 \\ 4 & 9 & 30 \end{pmatrix}$$

both have the unique solution $x = 3$, $y = 2$, yet no row of the second is a scalar multiple of a row of the first.

## Rubric Notes

Moodle review: Question 17, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): Baris-baris $[A \quad b]$ adalah kelipatan skalar baris-baris $[C \quad d]$.

The discussion PDF illustrates the counterexample with the systems $3x + 3y = 15$, $5x + 8y = 31$ and $3x + 7y = 23$, $4x + 9y = 30$, which share the solution $x = 3$, $y = 2$.
