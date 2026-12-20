---
id: "alin-quiz-01-2023-q35"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 35
question_label: "35"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\begin{pmatrix} 0 & 1 & 0 & -13 \\ 1 & 0 & 0 & 18 \\ 0 & 1 & 0 & 19 \end{pmatrix}$'
  - key: 'b'
    text: '$\begin{pmatrix} 1 & 6 & 2 & -13 \\ 0 & 1 & 3 & 18 \\ 0 & 0 & 0 & 19 \end{pmatrix}$'
  - key: 'c'
    text: '$\begin{pmatrix} 1 & 0 & 0 & -13 \\ 1 & 1 & 0 & 18 \\ 0 & 0 & 1 & 450 \end{pmatrix}$'
  - key: 'd'
    text: '$\begin{pmatrix} 1 & 0 & 0 & 0 & 90 \\ 0 & 1 & 0 & 0 & 13 \\ 0 & 0 & 0 & 1 & 2 \end{pmatrix}$'
correct_choice: 'd'
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 34)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 34)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Berikut ini yang merupakan bentuk eselon baris tereduksi adalah

a. $\begin{pmatrix} 0 & 1 & 0 & -13 \\ 1 & 0 & 0 & 18 \\ 0 & 1 & 0 & 19 \end{pmatrix}$

b. $\begin{pmatrix} 1 & 6 & 2 & -13 \\ 0 & 1 & 3 & 18 \\ 0 & 0 & 0 & 19 \end{pmatrix}$

c. $\begin{pmatrix} 1 & 0 & 0 & -13 \\ 1 & 1 & 0 & 18 \\ 0 & 0 & 1 & 450 \end{pmatrix}$

d. $\begin{pmatrix} 1 & 0 & 0 & 0 & 90 \\ 0 & 1 & 0 & 0 & 13 \\ 0 & 0 & 0 & 1 & 2 \end{pmatrix}$

## Hint

Check the four RREF conditions: leading ones, each leading one to the right of the one above, zero rows at the bottom, and zeros above and below every leading one.

## Solution

- a: the leading $1$ of row 2 is in column 1, to the left of the leading $1$ of row 1 in column 2, and column 2 has two leading entries.
- b: column 2 is a pivot column but has $6$ above its leading $1$.
- c: rows 1 and 2 both have their first nonzero entry in column 1.
- d: the pivots are in columns 1, 2, and 4, each is the only nonzero entry of its column, and there are no zero rows. This is the RREF.

Hence d.

## Rubric Notes

Moodle review: Question 35, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $\begin{pmatrix} 1 & 0 & 0 & 0 & 90 \\ 0 & 1 & 0 & 0 & 13 \\ 0 & 0 & 0 & 1 & 2 \end{pmatrix}$.
