---
id: "alin-quiz-npc-asis-pra-uts-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 5
question_label: "2"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
---

## Problem

Bentuk eselon baris tereduksi dari suatu sistem persamaan linier mempunyai kolom nol, maka sistem linear tersebut memiliki tak hingga banyak solusi.

## Hint

A zero column means a free variable. Does a free variable still give infinitely many solutions when the system has no solution at all?

## Solution

A zero column in the reduced row echelon form corresponds to a variable without a pivot, that is a free variable. A consistent system with a free variable has infinitely many solutions, but the conclusion fails when the system is inconsistent.

The counterexample on the slide is

$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$

which is in reduced row echelon form and has a zero third column. Its last row reads $0 = 1$, so the system has no solution. Hence the statement is **SALAH**.

## Rubric Notes

Official answer (printed on the slide): SALAH.
