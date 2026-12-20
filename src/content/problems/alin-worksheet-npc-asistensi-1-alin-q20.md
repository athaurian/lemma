---
id: "alin-worksheet-npc-asistensi-1-alin-q20"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 26)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The augmented matrix is an embedded image on the slide. It was read from the picture and transcribed."
---

## Problem

Berikut merupakan matriks augmented SPL. SPL ini adalah SPL…

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 4 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

a. Tidak konsisten

b. Konsisten

c. Memiliki solusi unik

d. Tak hingga banyak solusi

## Hint

Read the last row as an equation. The matrix is already in reduced form, so no further work is needed.

## Solution

The answer is **a, tidak konsisten**.

The last row represents

$$0x + 0y + 0z = 1,$$

which no values of $x, y, z$ can satisfy, because the left side is always $0$ while the right side is $1$. A row of the form $[0\ \cdots\ 0\ |\ k]$ with $k \neq 0$ in the reduced augmented matrix always signals an inconsistent system.

The first three rows alone would give $x = 4$, $y = 3$, $z = 0$, but they cannot hold together with the impossible last row.
