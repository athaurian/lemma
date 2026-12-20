---
id: "alin-worksheet-npc-asistensi-1-alin-q25"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 25
question_label: "Slide 31"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "Tidak mempunyai solusi"
  - key: "b"
    text: "Semua kemungkinan lainnya bisa benar"
  - key: "c"
    text: "Mempunyai solusi tunggal"
  - key: "d"
    text: "Mempunyai tak hingga banyak solusi"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Option a is not printed on the question slide. It appears only on the answer slide, which marks 'a. Tidak mempunyai solusi'."
---

## Problem

Bentuk eselon baris tereduksi dari matriks augmented suatu sistem persamaan linear berupa matriks identitas, maka sistem persamaan linear tersebut

Select one:

a. Tidak mempunyai solusi

b. Semua kemungkinan lainnya bisa benar

c. Mempunyai solusi tunggal

d. Mempunyai tak hingga banyak solusi

## Hint

An identity matrix is square. Count the columns of an augmented matrix for $n$ unknowns and ask what a 1 in the last column would mean.

## Solution

The answer is **a, tidak mempunyai solusi**, taking the statement literally: the reduced form of the whole augmented matrix is the identity.

For $n$ unknowns, the augmented matrix $[A\ b]$ has $n + 1$ columns. If its EBT is an identity matrix, that identity is $(n+1) \times (n+1)$, so it has a leading 1 in the last column as well. The last row then reads

$$0x_1 + \cdots + 0x_n = 1,$$

which is impossible. For two unknowns:

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array}\right] \quad\text{means}\quad x_1 = 0,\ x_2 = 0,\ 0 = 1,$$

so the system is inconsistent.

A remark on reading: if "matriks identitas" referred only to the coefficient block, that is $\operatorname{EBT}(A) = I$ with a consistent right-hand side, the system would have a unique solution (option c). The answer key treats the whole augmented matrix, which is the literal reading and gives a.
