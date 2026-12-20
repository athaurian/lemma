---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q20"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 20
question_label: "Slide 26"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Tidak konsisten"
  - key: "b"
    text: "Konsisten"
  - key: "c"
    text: "Memiliki solusi unik"
  - key: "d"
    text: "Tak hingga banyak solusi"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut merupakan matriks augmented SPL. SPL ini adalah SPL…

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 4 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

a. Tidak konsisten

b. Konsisten

c. Memiliki solusi unik

d. Tak hingga banyak solusi

## Hint

Read the last row as an equation. Remember that the matrix is already in reduced form.

## Solution

The answer is **a, tidak konsisten**.

The last row represents the equation

$$0x + 0y + 0z = 1,$$

which no values of $x, y, z$ can satisfy, since the left side is always $0$ and the right side is $1$. A row of the form $[0\ 0\ \cdots\ 0\ |\ 1]$ in the reduced augmented matrix always signals an inconsistent system.

The first three rows would give $x = 4$, $y = 3$, $z = 0$, but they cannot be satisfied together with the impossible last row.
