---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The next slide answers True, citing a row [0 0 0 0 .... 1]."
  - "The key point is that [A | b] includes the augmented column, so an identity reduced form puts a pivot in that column."
---

## Problem

Jika suatu matriks augmented [A | b] tereduksi menjadi matriks identitas, maka solusinya inkonsisten (T/F)

## Hint

Count the columns of $[A \mid b]$ and ask what a pivot in the last column means.

## Solution

Suppose $[A \mid b]$ has $m$ rows and $n+1$ columns, with $A$ of size $m \times n$. If it reduces to the identity matrix, that identity is $m \times m$, so $m = n+1$ and every column, including the augmented column, is a pivot column.

The last row of the reduced matrix is then $[\,0\ \ 0\ \ \cdots\ \ 0 \mid 1\,]$, which stands for $0 = 1$, a contradiction. Therefore the system is inconsistent and the statement is **True**.