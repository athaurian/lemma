---
id: "alin-uas-pilgan-uas-alin-20-21-1-q20"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 20
question_label: "20"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "True"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks persegi dan SPL $A\mathbf{x} = \mathbf{b}$ mempunyai solusi tunggal, maka $\operatorname{Row}(A) = \operatorname{Col}(A)$.

## Hint

A unique solution with a square coefficient matrix forces $A$ to be invertible.

## Solution

If $A$ is $n \times n$ and $A\mathbf{x} = \mathbf{b}$ has exactly one solution, then $A$ is invertible (equivalently $\det A \neq 0$). Hence

$$\operatorname{Row}(A) = R^n = \operatorname{Col}(A):$$

both the row space and the column space are the whole of $R^n$. The statement is **True**.
