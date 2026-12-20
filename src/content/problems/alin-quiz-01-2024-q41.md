---
id: "alin-quiz-01-2024-q41"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 41
question_label: "41"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 33)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/kuis 1 Gasal 2425.pdf (p. 33)"
has_diagram: false
has_illegible: false
---

## Problem

Jika SPL terdiri atas $n$ persamaan dan $n$ unknown mempunyai matriks augmented yang bentuk tereduksinya memiliki $n$ satu-utama, maka SPL tersebut memiliki solusi tunggal.

## Hint

Where can the $n$ leading ones sit in an $n \times (n+1)$ augmented matrix?

## Solution

The augmented matrix has $n$ rows and $n + 1$ columns. It is possible that one of the $n$ leading ones lies in the constant column, for example for $n = 2$:

$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

This matrix has two leading ones but its second row reads $0 = 1$, so the system is inconsistent. The statement therefore does not always hold: it is False. (With all $n$ leading ones in the coefficient columns the solution would indeed be unique.)

## Rubric Notes

Moodle review: Question 41, Correct (1.00/1.00). Accepted answer: False.
