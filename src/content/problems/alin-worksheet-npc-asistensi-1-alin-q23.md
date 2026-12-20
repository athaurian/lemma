---
id: "alin-worksheet-npc-asistensi-1-alin-q23"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 29)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan sistem persamaan linear $Ax = b$, $A$ matriks berordo $5 \times 2$, maka yang mungkin adalah

Select one:

a. Semua jawaban lainnya benar

b. Tidak konsisten

c. Mempunyai tepat satu solusi

d. Mempunyai tak hingga banyak solusi

## Hint

Five equations, two unknowns is over-determined. Can you build one example for each of the outcomes b, c and d?

## Solution

The answer is **a, semua jawaban lainnya benar**: each of b, c, d is possible.

With $A$ of size $5 \times 2$ there are 5 equations and 2 unknowns, and all three outcomes can occur:

- **Unique solution (c).** Take $x = 1$, $y = 1$, $x + y = 2$, $2x = 2$, $3y = 3$. Every equation holds only at $(1,1)$.
- **Infinitely many solutions (d).** Take the single equation $x + y = 2$ repeated five times. Every point on that line satisfies all five equations.
- **Inconsistent (b).** Take $x = 1$ and $x = 2$ among the equations. They cannot hold at the same time.

Since b, c and d are each possible, option a is the correct choice.

A useful summary for $m$ equations and $n$ unknowns: when $m > n$ all three outcomes are possible, when $m = n$ all three outcomes are possible, and when $m < n$ only infinite solutions or inconsistency are possible.
