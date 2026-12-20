---
id: "alin-quiz-01-2023-q23"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-01-2023"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/Salinan Kuis 1.pdf (p. 22)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Quiz1_2023 Bahas.pdf (p. 22)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The page prints the correct answer, which is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dates 8/09/23); taken from the archive folder 'Kuis 2023／2024 Ganjil'."
---

## Problem

Jika SPL terdiri atas $n$ persamaan dan $n$ unknown mempunyai matriks augmented yang bentuk tereduksinya memiliki $n$ satu-utama, maka SPL tersebut pasti memiliki solusi tunggal.

Select one:

True

False

## Hint

Where can the $n$ leading ones sit in an $n \times (n+1)$ augmented matrix?

## Solution

The augmented matrix has $n$ rows and $n + 1$ columns. One of the $n$ leading ones can lie in the last column, for example

$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix},$$

which represents $x = 0$ and $0 = 1$: the system is inconsistent. So $n$ leading ones do not guarantee a unique solution, and the statement is False.

## Rubric Notes

Moodle review: Question 23, Incorrect, Mark 0.00 out of 1.00 (selected answer: True).

Official answer (verbatim): False.
