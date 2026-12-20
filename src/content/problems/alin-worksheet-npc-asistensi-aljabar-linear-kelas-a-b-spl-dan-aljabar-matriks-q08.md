---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 8
question_label: "08"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 16-17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide's key is Benar. The argument needs the coefficient matrix to have at least as many columns as rows (in particular, to be square). For a system with more equations than unknowns a zero row does not force a free parameter."
---

## Problem

Diketahui terdapat SPL Homogen yang direpresentasikan dalam bentuk matriks augmented $A$. $A$ memiliki baris yang identik, maka SPL homogen tersebut memiliki solusi nontrivial.

## Hint

Subtract one of the identical rows from the other. What does a zero row say about the number of pivots?

## Solution

**Benar** (true) in the usual setting where the coefficient matrix is square, or has at most as many rows as columns.

If two rows of the augmented matrix are identical, subtracting one from the other gives a zero row, so the number of leading ones is less than the number of rows. For an $n \times n$ coefficient matrix this means

$$\operatorname{rank}(A) \le n-1 < n,$$

so at least one variable is free. A free parameter can be set to a nonzero value, producing a nontrivial solution of $Ax = 0$.

A caution for a rectangular system with more equations than unknowns: the augmented matrix

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{array}\right]$$

has two identical rows, yet its coefficient matrix has rank $2$ equal to the number of unknowns, so $x = 0$ is the only solution. The zero row alone guarantees nontrivial solutions only when there are at least as many columns as rows.
