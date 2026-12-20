---
id: "alin-worksheet-npc-asistensi-1-alin-q26"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 26
question_label: "Slide 32"
points: null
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 32)"
rubric_files: []
has_diagram: false
---

## Problem

Jika SPL terdiri atas n persamaan dan n unknown mempunyai matriks augmented yang bentuk tereduksinya memiliki n satu-utama, maka SPL tersebut pasti memiliki solusi tunggal.

Select one:

True

False

## Hint

Where can the leading 1s be in an augmented matrix that has one more column than rows? What if one of them is in the last column?

## Solution

False.

The augmented matrix has $n$ rows and one extra column for the right-hand side. It can have $n$ leading 1s while one of them lies in that last column, and then the system is inconsistent, not uniquely solvable.

For example, with $n = 2$:

$$\left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 0 & 1 \end{array}\right]$$

has two leading 1s, but the second row reads $0 = 1$, so there is no solution.

The implication "unique solution" holds only if all $n$ leading 1s are in the coefficient columns (and there is no zero row with a nonzero right-hand side). With $n$ pivots among the $n$ coefficient columns, every unknown is determined and no contradiction row can occur.
