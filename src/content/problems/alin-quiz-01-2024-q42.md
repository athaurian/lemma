---
id: "alin-quiz-01-2024-q42"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linear (Gasal 2024/2025)"
paper_slug: "alin-quiz-01-2024"
question_number: 42
question_label: "42"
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
audit_notes:
  - "The student answered True and the attempt was marked Incorrect; the printed correct answer is False."
---

## Problem

$A$ adalah matriks persegi yang bentuk eselon baris tereduksinya mempunyai baris nol, maka SPL $A\mathbf{x} = \mathbf{b}$ mempunyai tak hingga banyak solusi.

## Hint

A zero row in the coefficient part can pair with a nonzero constant.

## Solution

A zero row of $\operatorname{RREF}(A)$ gives a free variable only when the corresponding constant entry is also zero. If it is nonzero, the system is inconsistent instead. For example

$$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$$

has a zero row in $\operatorname{RREF}(A)$, but $[A \mid \mathbf{b}]$ reduces to a row $(0\ 0 \mid 1)$: no solution. The statement is False.

## Rubric Notes

Moodle review: Question 42, Incorrect for the student's attempt (0.00/1.00). Accepted answer: False.
