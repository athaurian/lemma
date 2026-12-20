---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q18"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 18
question_label: "Slide 24"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "ada 2 persamaan yang identik"
  - key: "b"
    text: "semua jawaban benar"
  - key: "c"
    text: "ada persamaan yang merupakan jumlahan 2 persamaan lain"
  - key: "d"
    text: "ada persamaan yang merupakan kelipatan yang lain"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 24)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer key on the slide is b, 'semua jawaban benar'. A zero row only guarantees that the rows are linearly dependent, so options a, c and d describe possible causes rather than necessary ones. The solution explains this nuance."
---

## Problem

EBT(A) mempunyai baris nol, A merupakan matriks augmented, maka …

a. ada 2 persamaan yang identik

b. semua jawaban benar

c. ada persamaan yang merupakan jumlahan 2 persamaan lain

d. ada persamaan yang merupakan kelipatan yang lain

## Hint

A zero row in the reduced form means one equation became $0 = 0$ after elimination. Think about what makes a set of rows linearly dependent.

## Solution

The intended answer is **b, semua jawaban benar**.

A zero row in $\operatorname{EBT}(A)$ means that row was eliminated to $0 = 0$, so that equation is a linear combination of the other rows. Among linearly dependent rows, each of the listed situations can occur:

- Two identical equations (a).
- One equation equal to the sum of two others (c).
- One equation a scalar multiple of another (d).

For example, the augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

has a zero row. Depending on the original matrix, that zero row may come from a repeated equation, a sum of two equations, or a multiple of another equation.

One precision: a zero row guarantees only linear dependence of the rows, not each of a, c, d in every instance. The options are read as possible causes, and the source's answer key marks b.
