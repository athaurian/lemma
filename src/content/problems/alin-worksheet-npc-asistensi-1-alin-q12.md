---
id: "alin-worksheet-npc-asistensi-1-alin-q12"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 12
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Metode Substitusi"
  - key: "b"
    text: "Metode Eliminasi"
  - key: "c"
    text: "Metode Matriks"
  - key: "d"
    text: "Metode Grafik atau geometris"
  - key: "e"
    text: "Metode Interpolasi"
correct_choice:
  - "a"
  - "b"
  - "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 16)"
rubric_files: []
has_diagram: false
---

## Problem

Terdapat sebuah SPL dengan 5 unknown dan 5 persamaan. Berikut ini yang merupakan metode yang dapat digunakan untuk menyelesaikan nya adalah (pilih semua jawaban yang benar):

a. Metode Substitusi

b. Metode Eliminasi

c. Metode Matriks

d. Metode Grafik atau geometris

e. Metode Interpolasi

## Hint

Which methods scale to five unknowns? Drawing a picture needs one axis per unknown, and interpolation builds a function from data points rather than solving a given system.

## Solution

The answer is **a, b, c**: substitution, elimination, and matrix methods.

- **a. Substitusi.** Solve one equation for one unknown and substitute it into the others. It works for any size, though it is slow by hand for $5 \times 5$.
- **b. Eliminasi.** Add multiples of one equation to another to eliminate unknowns. This is Gaussian elimination.
- **c. Matriks.** Form the augmented matrix and row-reduce, for example with Gauss-Jordan. Same elimination, organized in matrix form.
- **d. Grafik atau geometris.** A 5-unknown system lives in 5 dimensions, one axis per unknown, which cannot be drawn, so the graphical method does not apply in practice.
- **e. Interpolasi.** Interpolation constructs a polynomial or function passing through given data points. It is not a method for solving a given linear system.
