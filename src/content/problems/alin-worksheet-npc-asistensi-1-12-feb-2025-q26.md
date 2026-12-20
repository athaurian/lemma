---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q26"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 26
question_label: "Slide 32"
points: null
language: "mixed"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

Jika SPL terdiri atas n persamaan dan n unknown mempunyai matriks augmented yang bentuk tereduksinya memiliki n satu-utama, maka SPL tersebut pasti memiliki solusi tunggal.

Select one: True / False

## Hint

Count the columns of the augmented matrix. With $n$ leading 1s and $n+1$ columns, where can the last leading 1 sit?

## Solution

False. If the $n$ leading 1s sit one per row and all of them lie in the $n$ coefficient columns, then $\operatorname{rank}(A) = n$ and the solution is indeed unique. But a leading 1 can also sit in the last column.

For $n = 2$:

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 0 & 0 & 1 \end{array}\right]$$

has two leading 1s, one in column 1 and one in the constant column. It represents $x_1 = 0$ and $0 = 1$, so the system is inconsistent, not uniquely solvable.

The correct statement adds that the leading 1s lie in the coefficient columns, that is, that the system is consistent.
