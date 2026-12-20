---
id: "alin-ik22-lk-04-q07"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 7
question_label: "B2"
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ adalah matriks berordo $n \times n$ dan $Rank(A) = n$, maka untuk setiap $\mathbf{b}$, $A\mathbf{x} = \mathbf{b}$ memiliki solusi trivial saja.

## Hint

Full rank on a square matrix means invertible. What is the unique solution when $\mathbf{b} \ne \mathbf{0}$?

## Solution

**SALAH.** Since $Rank(A) = n$ for an $n \times n$ matrix, $A$ is invertible, and $A\mathbf{x} = \mathbf{b}$ has the unique solution

$$\mathbf{x} = A^{-1}\mathbf{b}$$

for every $\mathbf{b}$. This solution is trivial, $\mathbf{x} = \mathbf{0}$, only when $\mathbf{b} = \mathbf{0}$. For $\mathbf{b} \ne \mathbf{0}$ the unique solution is nonzero. For example $A = I_2$ and $\mathbf{b} = (1,2)$ give $\mathbf{x} = (1,2)$.
