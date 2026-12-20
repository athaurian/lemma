---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 9
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The next slide answers False: a full-rank coefficient matrix leaves only the trivial solution."
---

## Problem

Diberikan matriks augmented [A | b] dari sebuah SPL homogen. Jika EBT(A) = I, maka SPL memiliki tak hingga banyak solusi (T/F)

## Hint

A homogeneous system is always consistent. How many free variables remain when the coefficient matrix has a pivot in every column?

## Solution

For a homogeneous system $Ax = 0$ the zero vector is always a solution, so the system is consistent.

If $\operatorname{EBT}(A) = I$, then $A$ is square with full rank, with a pivot in every column and no free variables. The only solution is the trivial one, $x = 0$. Hence the system has exactly one solution, not infinitely many, and the statement is **False**.