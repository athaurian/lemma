---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q25"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Option a is not printed on the question slide. It appears only with the answer on the same slide, which marks 'a. Tidak mempunyai solusi'."
---

## Problem

Bentuk eselon baris tereduksi dari matriks augmented suatu sistem persamaan linear berupa matriks identitas, maka sistem persamaan linear tersebut

Select one:

a. Tidak mempunyai solusi

b. Semua kemungkinan lainnya bisa benar

c. Mempunyai solusi tunggal

d. Mempunyai tak hingga banyak solusi

## Hint

An identity matrix is square. Count the columns of an augmented matrix for $n$ unknowns and ask what the last column of the identity means.

## Solution

The answer is **a, tidak mempunyai solusi**.

For $n$ unknowns the augmented matrix $[A\ b]$ has $n + 1$ columns. If its RREF is the identity matrix, that identity is $(n+1) \times (n+1)$, so it has a leading 1 in the last column as well. The last row then reads

$$0x_1 + \cdots + 0x_n = 1,$$

which is impossible. For example, for two unknowns:

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array}\right] \quad\text{means}\quad x_1 = 0,\ x_2 = 0,\ 0 = 1.$$

So the system is inconsistent.

A remark on reading: if "matriks identitas" referred only to the coefficient block, that is, $\operatorname{RREF}(A) = I$, then the system would have a unique solution. The source's answer treats the whole augmented matrix, which is the literal reading and gives a.
