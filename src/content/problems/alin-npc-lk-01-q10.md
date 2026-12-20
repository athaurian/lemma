---
id: "alin-npc-lk-01-q10"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 10
question_label: "C4"
points: 4
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Read literally: an identity reduced form of the augmented matrix puts a pivot in the constant column, so the system is inconsistent. A 2024/2025 course slide for the same statement also marks \"Tidak mempunyai solusi\". If only the coefficient block were meant, the answer would be Benar."
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

Bentuk tereduksi suatu matriks *augmented* berupa matriks identitas, maka SPL tersebut mempunyai tepat satu solusi.

## Hint

An augmented matrix for $n$ unknowns has $n + 1$ columns. Where does the extra column of a full identity go?

## Solution

**SALAH.** For a system with $n$ unknowns the augmented matrix $[A \mid b]$ has $n + 1$ columns. If its reduced row echelon form is an identity matrix, that identity has $n + 1$ rows and a leading $1$ in the last column as well, so one row reads

$$0x_1 + \cdots + 0x_n = 1,$$

which is impossible. The system is then inconsistent, not uniquely solvable. For two unknowns:

$$\left[\begin{array}{cc|c} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array}\right] \quad\text{means}\quad x_1 = 0,\ x_2 = 0,\ 0 = 1.$$

If the phrase were read as "the coefficient part reduces to the identity", that is $\operatorname{RREF}(A) = I$, the system would have a unique solution. The statement says that the reduced form of the augmented matrix is the identity, and under that literal reading the claim of exactly one solution is false.
