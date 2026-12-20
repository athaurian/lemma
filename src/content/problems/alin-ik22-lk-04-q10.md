---
id: "alin-ik22-lk-04-q10"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 10
question_label: "B5"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks berordo $m \times n$ dan $m < n$, maka $nulitas(A) > 0$.

## Hint

The rank cannot exceed the number of rows. Apply rank plus nullity equals the number of columns.

## Solution

**BENAR.** Since $A$ has $m$ rows, $rank(A) \le m$. Because $m < n$,

$$nulitas(A) = n - rank(A) \ge n - m > 0.$$

Equivalently, the homogeneous system $A\mathbf{x} = \mathbf{0}$ has $n$ unknowns and at most $m < n$ pivot columns, so at least one free variable exists and there is a nontrivial solution.
