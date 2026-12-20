---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q23"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 23
question_label: "Slide 29"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Semua jawaban lainnya benar"
  - key: "b"
    text: "Tidak konsisten"
  - key: "c"
    text: "Mempunyai tepat satu solusi"
  - key: "d"
    text: "Mempunyai tak hingga banyak solusi"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 29)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan sistem persamaan linear Ax = b, A matriks berordo 5x2, maka yang mungkin adalah

Select one:

a. Semua jawaban lainnya benar

b. Tidak konsisten

c. Mempunyai tepat satu solusi

d. Mempunyai tak hingga banyak solusi

## Hint

Five equations in two unknowns is over-determined, but that does not exclude any outcome. Try to build a small example for each option.

## Solution

The answer is **a, semua jawaban lainnya benar**, because b, c and d can each happen.

With $A$ of size $5 \times 2$, the rank of $A$ is at most $2$:

- **Tidak konsisten (b):** take $x + y = 0$ and $x + y = 1$ among the five equations. No point satisfies both.
- **Tepat satu solusi (c):** take $x + y = 2$ and $x - y = 0$, and repeat or combine these equations so that all five are satisfied by the single point $(1, 1)$.
- **Tak hingga banyak solusi (d):** take all five equations equal to $x + y = 1$. Every point on that line is a solution.

So a $5 \times 2$ system can be inconsistent, have one solution, or have infinitely many. It cannot have exactly 3 solutions, for instance, but that option is not offered.
